import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowRight, Code, Database, Globe, Layers, MessageSquare, Shield, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Understand the Internet's Backbone—<span className="text-primary">Visually</span>.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Explore how protocols like HTTPS, DNS, and WebSocket power your digital world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                Explore Protocols <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                View Diagram <Layers className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="relative h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80" 
              alt="Network visualization" 
              fill 
              className="object-cover rounded-lg"
              priority
            />
          </div>
        </div>
      </section>

      {/* Interactive Protocol Grid */}
      <section className="py-16 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Core Network Protocols</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the key protocols that make the internet work. Click on any protocol to learn more.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {protocols.map((protocol) => (
            <Card key={protocol.name} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="bg-primary/5 pb-2">
                <div className="flex items-center gap-3">
                  {protocol.icon}
                  <CardTitle>{protocol.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <CardDescription className="text-sm">{protocol.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Link href={`/protocols/${protocol.slug}`} className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                  Learn more <ArrowRight className="h-3 w-3" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Visual Flow Diagram Preview */}
      <section className="py-16 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How Protocols Work Together</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visualize the relationships between different protocols in a network stack.
          </p>
        </div>

        <div className="relative h-[400px] border rounded-lg overflow-hidden bg-black/5">
          {/* This would be replaced with an actual SVG diagram component */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">Interactive diagram preview</p>
              <Button>
                View Full Diagram
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Use Case Highlights */}
      <section className="py-16 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Real-World Applications</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how these protocols power the applications you use every day.
          </p>
        </div>

        <Tabs defaultValue="browsing" className="max-w-3xl mx-auto">
          <TabsList className="grid grid-cols-3 mb-8">
            <TabsTrigger value="browsing">Secure Browsing</TabsTrigger>
            <TabsTrigger value="chat">Real-Time Chat</TabsTrigger>
            <TabsTrigger value="streaming">Media Streaming</TabsTrigger>
          </TabsList>
          <TabsContent value="browsing" className="p-6 bg-card rounded-lg border">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="md:w-1/3">
                <Shield className="h-16 w-16 text-primary mb-4" />
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-bold mb-2">Secure Browsing with HTTPS</h3>
                <p className="text-muted-foreground mb-4">
                  HTTPS encrypts the data exchanged between your browser and websites, protecting your
                  sensitive information from eavesdroppers and attackers.
                </p>
                <Button variant="outline" size="sm">
                  Learn how HTTPS works
                </Button>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="chat" className="p-6 bg-card rounded-lg border">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="md:w-1/3">
                <MessageSquare className="h-16 w-16 text-primary mb-4" />
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-bold mb-2">Real-Time Chat via WebSocket</h3>
                <p className="text-muted-foreground mb-4">
                  WebSocket enables bidirectional, real-time communication between clients and servers,
                  making instant messaging and live updates possible.
                </p>
                <Button variant="outline" size="sm">
                  Explore WebSocket protocol
                </Button>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="streaming" className="p-6 bg-card rounded-lg border">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="md:w-1/3">
                <Zap className="h-16 w-16 text-primary mb-4" />
              </div>
              <div className="md:w-2/3">
                <h3 className="text-xl font-bold mb-2">Streaming with UDP</h3>
                <p className="text-muted-foreground mb-4">
                  UDP prioritizes speed over reliability, making it ideal for streaming media where
                  occasional packet loss is preferable to delays.
                </p>
                <Button variant="outline" size="sm">
                  Discover UDP benefits
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Onboarding & Learning Section */}
      <section className="py-16 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Start Your Learning Journey</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Whether you're a student, developer, or IT professional, our resources help you understand
              network protocols through visual learning and practical examples.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2">
                <div className="rounded-full bg-primary/10 p-1 mt-1">
                  <ArrowRight className="h-4 w-4 text-primary" />
                </div>
                <span>Interactive diagrams that show protocol interactions</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="rounded-full bg-primary/10 p-1 mt-1">
                  <ArrowRight className="h-4 w-4 text-primary" />
                </div>
                <span>Comprehensive glossary of networking terms</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="rounded-full bg-primary/10 p-1 mt-1">
                  <ArrowRight className="h-4 w-4 text-primary" />
                </div>
                <span>Real-world use cases and practical applications</span>
              </li>
            </ul>
            <Button className="gap-2">
              Start Learning Journey <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80" 
              alt="Learning network protocols" 
              fill 
              className="object-cover rounded-lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

// Sample protocol data
const protocols = [
  {
    name: 'HTTP/HTTPS',
    slug: 'http-https',
    icon: <Globe className="h-5 w-5 text-primary" />,
    description: 'The foundation of data communication on the web, enabling secure transfer of hypertext between clients and servers.'
  },
  {
    name: 'DNS',
    slug: 'dns',
    icon: <Database className="h-5 w-5 text-primary" />,
    description: 'The internet\'s phonebook, translating human-readable domain names into IP addresses computers can understand.'
  },
  {
    name: 'TCP/IP',
    slug: 'tcp-ip',
    icon: <Layers className="h-5 w-5 text-primary" />,
    description: 'The fundamental suite of protocols that enables reliable, ordered delivery of data packets across networks.'
  },
  {
    name: 'WebSocket',
    slug: 'websocket',
    icon: <MessageSquare className="h-5 w-5 text-primary" />,
    description: 'Provides full-duplex communication channels over a single TCP connection, enabling real-time data exchange.'
  },
  {
    name: 'REST API',
    slug: 'rest-api',
    icon: <Code className="h-5 w-5 text-primary" />,
    description: 'An architectural style for designing networked applications, emphasizing scalability and stateless operations.'
  },
  {
    name: 'UDP',
    slug: 'udp',
    icon: <Zap className="h-5 w-5 text-primary" />,
    description: 'A connectionless protocol that prioritizes speed over reliability, ideal for streaming and real-time applications.'
  },
];