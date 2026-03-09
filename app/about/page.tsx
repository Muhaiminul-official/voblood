import { Heart, Users, Target, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Our Mission</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're dedicated to connecting blood donors with those in need, making it easier to save lives through blood donation.
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-16">
          <div className="bg-card border border-border rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <Target className="w-8 h-8 text-primary" />
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our mission is to create a bridge between blood donors and those in urgent need. By leveraging technology, we make it easier for university students to register as donors and help others quickly find available blood donors in their area. We believe that every donation has the power to save up to three lives.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-8">
              <Heart className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Compassion</h3>
              <p className="text-muted-foreground">
                We believe in the power of human compassion and the willingness to help those in need, regardless of circumstances.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8">
              <Users className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-muted-foreground">
                Building a strong community of donors who support each other and work together for a common cause.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8">
              <Zap className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Efficiency</h3>
              <p className="text-muted-foreground">
                Using technology to make blood donation and donor search as quick and efficient as possible.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8">
              <Target className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-3">Transparency</h3>
              <p className="text-muted-foreground">
                Maintaining complete transparency in all our operations and building trust with our community.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">How It Works</h2>
          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 text-primary font-bold text-lg">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Register as a Donor</h3>
                <p className="text-muted-foreground">
                  Sign up with your basic information, blood group, and location. Your profile will be visible to those searching for donors.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 text-primary font-bold text-lg">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Create Blood Requests</h3>
                <p className="text-muted-foreground">
                  When you or someone you know needs blood, create a blood request with the required blood group and location details.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 text-primary font-bold text-lg">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Find Available Donors</h3>
                <p className="text-muted-foreground">
                  Search for donors by blood group, division, and district. Filter results to find the most suitable donors near you.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 text-primary font-bold text-lg">
                  4
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Connect and Donate</h3>
                <p className="text-muted-foreground">
                  Call or contact available donors directly. After donation, update your profile with the donation date.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Donate Section */}
        <section className="mb-16 bg-card border border-border rounded-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-8">Why Blood Donation Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-3">One Donation, Three Lives</h3>
              <p className="text-muted-foreground leading-relaxed">
                A single blood donation can be separated into different components (red cells, plasma, platelets) and help save up to three lives.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Continuous Need</h3>
              <p className="text-muted-foreground leading-relaxed">
                Blood is needed constantly for surgeries, trauma cases, cancer treatment, and managing chronic diseases.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Health Benefits</h3>
              <p className="text-muted-foreground leading-relaxed">
                Regular blood donation can help reduce the risk of heart attacks and strokes. Plus, you get a free health checkup.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Community Impact</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your donation strengthens the entire community and creates a network of mutual support and care.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary/10 border border-primary/20 rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join our community of lifesavers. Whether you want to donate or find a donor, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/register"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Register as Donor
            </a>
            <a
              href="/find-donors"
              className="inline-block px-8 py-3 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors border border-border"
            >
              Find Donors
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
