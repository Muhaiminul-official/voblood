'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI, donorAPI, requestAPI } from '@/lib/api';
import { Droplet, Calendar, Heart, AlertCircle } from 'lucide-react';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodGroup: string;
  division: string;
  district: string;
  upazila: string;
  address: string;
  lastDonationDate: string | null;
  availabilityStatus: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [daysUntilEligible, setDaysUntilEligible] = useState(0);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await authAPI.getProfile();
        setUser(response.user);

        // Calculate days until eligible to donate again
        if (response.user.lastDonationDate) {
          const lastDonation = new Date(response.user.lastDonationDate);
          const today = new Date();
          const daysSinceLastDonation = Math.floor(
            (today.getTime() - lastDonation.getTime()) / (1000 * 60 * 60 * 24)
          );
          setDaysUntilEligible(Math.max(0, 90 - daysSinceLastDonation));
        }
      } catch (error) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleUpdateDonation = async () => {
    setUpdating(true);
    try {
      await donorAPI.updateDonation({
        lastDonationDate: new Date().toISOString(),
      });
      // Refresh profile
      const response = await authAPI.getProfile();
      setUser(response.user);
      setDaysUntilEligible(90);
    } catch (error) {
      console.error('Error updating donation:', error);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-background text-foreground py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome, {user.name}</h1>
          <p className="text-muted-foreground">Manage your donor profile and donation history</p>
        </div>

        {/* Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Blood Group Card */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Blood Group</h2>
              <Droplet className="w-6 h-6 text-primary" />
            </div>
            <p className="text-4xl font-bold text-primary mb-2">{user.bloodGroup}</p>
            <p className="text-sm text-muted-foreground">Your blood type</p>
          </div>

          {/* Availability Card */}
          <div className={`rounded-lg p-6 border ${
            user.availabilityStatus === 'Available'
              ? 'bg-green-900/10 border-green-500/30'
              : 'bg-yellow-900/10 border-yellow-500/30'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Status</h2>
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <p className={`text-4xl font-bold mb-2 ${
              user.availabilityStatus === 'Available'
                ? 'text-green-400'
                : 'text-yellow-400'
            }`}>
              {user.availabilityStatus}
            </p>
            <p className="text-sm text-muted-foreground">Donation availability</p>
          </div>
        </div>

        {/* Donation History Card */}
        {user.lastDonationDate && (
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Donation History</h2>
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Last Donation: {new Date(user.lastDonationDate).toLocaleDateString()}
            </p>
            {daysUntilEligible > 0 && (
              <div className="bg-yellow-900/20 border border-yellow-500/30 rounded p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium mb-1">Not eligible to donate yet</p>
                  <p className="text-muted-foreground">
                    You can donate again in <span className="font-semibold text-yellow-400">{daysUntilEligible} days</span>
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Profile Details */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Full Name</p>
              <p className="text-lg font-semibold">{user.name}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Email</p>
              <p className="text-lg font-semibold">{user.email}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Phone</p>
              <p className="text-lg font-semibold">{user.phone}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Blood Group</p>
              <p className="text-lg font-semibold">{user.bloodGroup}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Division</p>
              <p className="text-lg font-semibold">{user.division}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">District</p>
              <p className="text-lg font-semibold">{user.district}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs font-medium text-muted-foreground mb-1">Address</p>
              <p className="text-lg font-semibold">{user.address}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {daysUntilEligible === 0 && user.lastDonationDate && (
            <button
              onClick={handleUpdateDonation}
              disabled={updating}
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-semibold disabled:opacity-50"
            >
              {updating ? 'Updating...' : 'Update Donation Date'}
            </button>
          )}
          <button
            className="w-full px-4 py-2 border border-primary text-primary rounded hover:bg-primary/10 transition-colors font-semibold"
            onClick={() => router.push('/find-donors')}
          >
            Find Donors
          </button>
        </div>
      </div>
    </main>
  );
}
