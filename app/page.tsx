'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { requestAPI } from '@/lib/api';
import { Droplet, Heart, Users } from 'lucide-react';

interface BloodRequest {
  id: string;
  patientName: string;
  bloodGroup: string;
  hospital: string;
  division: string;
  district: string;
  requiredDate: string;
  status: string;
  createdAt: string;
}

export default function HomePage() {
  const [recentRequests, setRecentRequests] = useState<BloodRequest[]>([]);
  const [totalDonors, setTotalDonors] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await requestAPI.getAllRequests(1, 6, 'Active');
        setRecentRequests(data.requests);
        // In a real app, you'd fetch donor count too
        setTotalDonors(150); // Mock data
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative px-6 py-24 sm:py-32 lg:px-8 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <Droplet className="w-16 h-16 text-primary" />
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Donate Blood, Save Lives
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Connect with blood donors in your area. Register as a donor or find blood donors quickly based on blood group and location.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="px-8 py-3 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-semibold text-center w-full sm:w-auto">
              Register as Donor
            </Link>
            <Link href="/find-donors" className="px-8 py-3 border border-primary text-primary rounded hover:bg-primary/10 transition-colors font-semibold text-center w-full sm:w-auto">
              Find Donors
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-16 sm:py-20 lg:px-8 border-t border-border">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg bg-card border border-border p-8 text-center">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-4xl font-bold mb-2">{totalDonors}+</p>
              <p className="text-muted-foreground">Active Donors</p>
            </div>
            <div className="rounded-lg bg-card border border-border p-8 text-center">
              <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <p className="text-4xl font-bold mb-2">{recentRequests.length}</p>
              <p className="text-muted-foreground">Active Requests</p>
            </div>
            <div className="rounded-lg bg-card border border-border p-8 text-center">
              <Droplet className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-4xl font-bold mb-2">8</p>
              <p className="text-muted-foreground">Blood Groups</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Donate Section */}
      <section className="px-6 py-16 sm:py-20 lg:px-8 bg-secondary/50 border-t border-border">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Why Donate Blood?</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Save Lives
              </h3>
              <p className="text-muted-foreground">
                Blood is needed for surgery, trauma, anemia, and cancer patients. Your donation can help save up to 3 lives.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Health Check
              </h3>
              <p className="text-muted-foreground">
                Every donation includes a free mini health checkup including blood pressure and hemoglobin level.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Free from Disease
              </h3>
              <p className="text-muted-foreground">
                Your blood is tested for all major diseases. It ensures your blood is safe to donate.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Build Community
              </h3>
              <p className="text-muted-foreground">
                Join our community of lifesavers and connect with donors who share your passion for helping others.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Requests Section */}
      <section className="px-6 py-16 sm:py-20 lg:px-8 border-t border-border">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">Recent Blood Requests</h2>
          
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading requests...</p>
            </div>
          ) : recentRequests.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No active blood requests at the moment</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentRequests.map(req => (
                <div
                  key={req.id}
                  className="rounded-lg bg-card border border-border p-6 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{req.patientName}</h3>
                      <p className="text-sm text-muted-foreground">{req.hospital}</p>
                    </div>
                    <span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                      {req.bloodGroup}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm mb-4">
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Location:</span> {req.district}, {req.division}
                    </p>
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">Required By:</span>{' '}
                      {new Date(req.requiredDate).toLocaleDateString()}
                    </p>
                  </div>
                  <Link href="/find-donors" className="block w-full px-4 py-2 border border-primary text-primary rounded hover:bg-primary/10 transition-colors font-semibold text-center">
                    Find Donor
                  </Link>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/find-donors" className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-semibold">
              View All Blood Requests
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 sm:py-20 lg:px-8 bg-primary/10 border-t border-border">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of donors who are saving lives every day. Register now and help someone in need.
          </p>
          <Link href="/register" className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-semibold">
            Get Started Today
          </Link>
        </div>
      </section>
    </main>
  );
}
