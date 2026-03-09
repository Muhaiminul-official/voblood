'use client';

import { useState, useEffect } from 'react';
import { donorAPI } from '@/lib/api';
import { Phone, MapPin, Droplet, Filter } from 'lucide-react';

const BLOOD_GROUPS = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
const DIVISIONS = [
  'Dhaka', 'Chittagong', 'Khulna', 'Rajshahi', 'Barisal', 'Sylhet', 'Rangpur', 'Mymensingh'
];
const DISTRICTS: Record<string, string[]> = {
  'Dhaka': ['Dhaka', 'Gazipur', 'Narayanganj', 'Tangail'],
  'Chittagong': ['Chittagong', 'Cox Bazaar', 'Rangamati', 'Bandarban'],
  'Khulna': ['Khulna', 'Jessore', 'Satkhira', 'Magura'],
};

interface Donor {
  id: string;
  name: string;
  bloodGroup: string;
  phone: string;
  division: string;
  district: string;
  upazila: string;
  address: string;
  lastDonationDate: string | null;
  availabilityStatus: string;
  isEligibleToDonate: boolean;
}

export default function FindDonorsPage() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(false);
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [division, setDivision] = useState('Dhaka');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const currentDistricts = DISTRICTS[division] || [];

  useEffect(() => {
    searchDonors();
  }, []);

  const searchDonors = async () => {
    setLoading(true);
    try {
      const result = await donorAPI.searchDonors({
        bloodGroup,
        division,
        district: district || undefined,
        upazila: upazila || undefined,
        page,
        limit: 12,
      });
      setDonors(result.donors);
      setTotalPages(result.pagination.totalPages);
    } catch (error) {
      console.error('Error searching donors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    searchDonors();
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  return (
    <main className="min-h-screen bg-background text-foreground py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Find Blood Donors</h1>
          <p className="text-muted-foreground">Search for available donors in your area</p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-12">
          <div className="bg-card border border-border rounded-lg p-6 md:p-8">
            {/* Mobile Filter Toggle */}
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden w-full mb-6 flex items-center justify-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <Filter className="w-5 h-5" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>

            {/* Filter Grid */}
            <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 ${!showFilters && 'hidden md:grid'}`}>
              <div>
                <label className="block text-sm font-medium mb-2">Blood Group *</label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground"
                >
                  {BLOOD_GROUPS.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Division *</label>
                <select
                  value={division}
                  onChange={(e) => {
                    setDivision(e.target.value);
                    setDistrict('');
                  }}
                  className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground"
                >
                  {DIVISIONS.map(div => (
                    <option key={div} value={div}>{div}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">District</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground"
                >
                  <option value="">All Districts</option>
                  {currentDistricts.map(dist => (
                    <option key={dist} value={dist}>{dist}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Upazila</label>
                <input
                  type="text"
                  value={upazila}
                  onChange={(e) => setUpazila(e.target.value)}
                  placeholder="Optional"
                  className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full md:w-auto px-6 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-semibold disabled:opacity-50"
            >
              {loading ? 'Searching...' : 'Search Donors'}
            </button>
          </div>
        </form>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading donors...</p>
          </div>
        ) : donors.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No donors found with your criteria</p>
            <p className="text-sm text-muted-foreground mt-2">Try adjusting your search filters</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {donors.map(donor => (
                <div
                  key={donor.id}
                  className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{donor.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{donor.availabilityStatus}</p>
                    </div>
                    <span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <Droplet className="w-4 h-4" />
                      {donor.bloodGroup}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-3 mb-6 text-sm">
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                      <span>{donor.phone}</span>
                    </div>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                      <span>{donor.district}, {donor.division}</span>
                    </div>
                    {donor.upazila && (
                      <div className="text-xs text-muted-foreground">
                        <p><span className="font-medium">Upazila:</span> {donor.upazila}</p>
                      </div>
                    )}
                    {donor.lastDonationDate && (
                      <div className="text-xs text-muted-foreground">
                        <p><span className="font-medium">Last Donation:</span> {new Date(donor.lastDonationDate).toLocaleDateString()}</p>
                      </div>
                    )}
                    {donor.isEligibleToDonate ? (
                      <p className="text-xs text-green-400 font-medium">
                        Eligible to donate now
                      </p>
                    ) : (
                      <p className="text-xs text-yellow-500 font-medium">
                        Not eligible for 90 days after donation
                      </p>
                    )}
                  </div>

                  {/* Call Button */}
                  <button
                    onClick={() => handleCall(donor.phone)}
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors font-semibold"
                  >
                    Call Donor
                  </button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => {
                    setPage(page - 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 border border-primary text-primary rounded hover:bg-primary/10 transition-colors disabled:opacity-50"
                >
                  Previous
                </button>
                <span className="text-sm text-muted-foreground">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page === totalPages}
                  onClick={() => {
                    setPage(page + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 border border-primary text-primary rounded hover:bg-primary/10 transition-colors disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
