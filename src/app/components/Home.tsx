import { Link } from "react-router";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { ChatWidget } from "./ChatWidget";
import { MessageSquare, CheckCircle, Clock, Users, ArrowRight } from "lucide-react";

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">BetaStream</span>
            </div>
            <Link to="/login">
              <Button className="cursor-pointer">Login</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome! I'm Here to Help With Your Support Needs
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Get instant help from our support team. We're here 24/7 to answer your questions and solve your problems.          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" className="text-lg px-8">
              Get Started
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-300 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Issue Resolution</h3>
                <p className="text-gray-600">
                  Receive guided troubleshooting steps instantly. Most issues like streaming errors, upload failures, and login problems can be resolved within minutes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-purple-300 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Intelligent Support Assistant</h3>
                <p className="text-gray-600">
                  Our system follows a structured workflow to diagnose problems, check existing tickets, and create new support requests when necessary.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-green-300 transition-colors">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Ticket Tracking</h3>
                <p className="text-gray-600">
                  Track your support requests easily. View ticket status, updates, and resolutions directly through the support system.                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      {/* <section className="py-16 px-4 bg-white/50"> */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12" >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div>Support Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10k+</div>
              <div>Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2.3hrs</div>
              <div>Avg Response Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">156</div>
              <div>Tickets Resolved Today</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Need Assistance? We're Here to Help
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Start a conversation with our support assistant to resolve issues related to streaming, uploads, billing, platform access, or technical operations.
          </p>
        </div>
      </section>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
}
