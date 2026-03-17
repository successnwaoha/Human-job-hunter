import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ParticleBackground } from "@/components/particle-background";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

// 1. Define the Post interface
interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  overview: string;
  mainImage: any;
  publishedAt: string;
}

// 2. Fetch data (Server Component)
async function getPosts() {
  const query = `
    *[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      overview,
      mainImage,
      publishedAt
    }
  `;
  return client.fetch(query);
}

export const revalidate = 60; // Revalidate every 60 seconds

export default async function BlogPage() {
  const posts: Post[] = await getPosts();

  return (
    <main className="relative min-h-screen bg-background">
      <ParticleBackground />
      <Navbar />

      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              Insights for <span className="text-blue-600">Devs</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Career hacks, resume tips, and interview strategies for software engineers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link key={post._id} href={`/blog/${post.slug.current}`} className="group">
                <Card className="h-full border border-border bg-card/50 backdrop-blur-sm overflow-hidden hover:shadow-lg transition-all duration-300">
                  {post.mainImage && (
                    <div className="relative w-full h-48 overflow-hidden">
                      <Image
                        src={urlForImage(post.mainImage).url()}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(post.publishedAt).toLocaleDateString()}
                    </div>
                    <h2 className="text-xl font-bold group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h2>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-3">
                      {post.overview}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="link" className="px-0 text-blue-600">
                        Read Article &rarr;
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}