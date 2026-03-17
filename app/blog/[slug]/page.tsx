import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import { Calendar, ArrowLeft, Clock, User as UserIcon, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// --- HELPER: YOUTUBE EMBED (Native & Clean) ---
const YouTubeEmbed = ({ url }: { url: string }) => {
  if (!url) return null;

  // Extract Video ID from various YouTube URL formats
  const videoIdMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^#&?]*)/);
  const videoId = videoIdMatch ? videoIdMatch[1] : null;

  if (!videoId) return null;

  return (
    <div className="my-10 rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-black">
      <div className="relative pb-[56.25%] h-0">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>
    </div>
  );
};

// --- SALES CARD COMPONENT ---
function SalesCard() {
  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl sticky top-24">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-medium mb-4">
        <Clock className="w-3 h-3" /> Save 20 hours/week
      </div>
      <h3 className="text-xl font-bold mb-3">Hate applying for jobs?</h3>
      <p className="text-slate-300 text-sm mb-6 leading-relaxed">
        We assign a real human to find and apply to 20 roles a day for you. Stop scrolling, start interviewing.
      </p>
      <ul className="space-y-2 mb-6 text-sm text-slate-300">
        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" /> 400 Applications/mo</li>
        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" /> Human Expert</li>
        <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-400" /> 7-Day Refund</li>
      </ul>
      <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 rounded-xl">
        <Link href="/checkout">Hire My Ghost Applicant</Link>
      </Button>
    </div>
  );
}

// --- FETCHING LOGIC ---
export async function generateStaticParams() {
  const query = `*[_type == "post"]{ "slug": slug.current }`;
  const slugs = await client.fetch(query);
  return slugs.map((item: any) => ({ slug: item.slug }));
}

async function getPost(slug: string) {
  const query = `
    *[_type == "post" && slug.current == $slug][0] {
      title,
      mainImage,
      publishedAt,
      body,
      metaDescription,
      "author": author->{name, image, "bio": bio},
      "categories": categories[]->{title}
    }
  `;
  return client.fetch(query, { slug });
}

// --- PORTABLE TEXT COMPONENTS ---
const ptComponents = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset?._ref) return null;
      return (
        <figure className="relative w-full h-[400px] my-10 rounded-xl overflow-hidden shadow-md">
          <Image
            src={urlForImage(value).fit('max').auto('format').url()}
            alt={value.alt || 'Blog Image'}
            fill
            className="object-cover"
          />
          {value.alt && (
            <figcaption className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-2 text-center backdrop-blur-sm">
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
    // The Fixed Native YouTube Player
    youtube: ({ value }: any) => {
      return <YouTubeEmbed url={value.url} />;
    },
  },
  block: {
    h1: ({ children }: any) => {
        const id = children?.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') || '';
        return <h1 id={id} className="text-4xl font-bold mt-12 mb-6 scroll-mt-24">{children}</h1>;
    },
    h2: ({ children }: any) => {
        const id = children?.toString().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') || '';
        return <h2 id={id} className="text-3xl font-bold mt-12 mb-5 text-slate-800 scroll-mt-24 border-b pb-2">{children}</h2>;
    },
    h3: ({ children }: any) => <h3 className="text-2xl font-bold mt-8 mb-4 text-slate-800">{children}</h3>,
    normal: ({ children }: any) => <p className="text-lg text-slate-600 leading-8 mb-6">{children}</p>,
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-blue-500 pl-6 italic text-xl text-slate-700 my-8 bg-slate-50 p-6 rounded-r-xl">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => <ul className="list-disc pl-6 mb-6 text-lg text-slate-600 space-y-2">{children}</ul>,
    number: ({ children }: any) => <ol className="list-decimal pl-6 mb-6 text-lg text-slate-600 space-y-2">{children}</ol>,
  },
};

export const revalidate = 60;

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  // 1. Await the params to get the actual slug object
  const { slug } = await params;
  
  // 2. Pass the awaited slug string to the fetcher
  const post = await getPost(slug);

  if (!post) return (
    <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Post not found</h1>
    </div>
  );

  // Extract H2 headings for Table of Contents
  const headings = post.body
    .filter((block: any) => block._type === 'block' && block.style === 'h2')
    .map((block: any) => block.children[0].text);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <article className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
             <Link href="/blog" className="inline-flex items-center text-muted-foreground hover:text-blue-600 mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
            </Link>

            <div className="flex flex-wrap justify-center gap-2 mb-6">
                {post.categories?.map((cat: any) => (
                    <span key={cat.title} className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                        {cat.title}
                    </span>
                ))}
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight mb-6">
                {post.title}
            </h1>
            
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    {post.author?.image && (
                         <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-200">
                             <Image src={urlForImage(post.author.image).url()} alt={post.author.name} fill className="object-cover" />
                         </div>
                    )}
                    <span className="font-medium text-foreground">{post.author?.name || 'HumanJobHunter Team'}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>
          </div>

          {/* Grid Layout: Content + Sidebar */}
          <div className="grid lg:grid-cols-[1fr_350px] gap-12 max-w-6xl mx-auto">
            
            {/* Main Content Column */}
            <div>
                 {post.mainImage && (
                    <div className="relative w-full aspect-video mb-12 rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src={urlForImage(post.mainImage).url()}
                            alt={post.mainImage.alt || post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                )}

                <div className="prose prose-lg prose-slate max-w-none">
                    <PortableText value={post.body} components={ptComponents} />
                </div>
            </div>

            {/* Sidebar Column */}
            <aside className="hidden lg:block space-y-8 h-fit sticky top-24">
                {/* Table of Contents */}
                {headings.length > 0 && (
                    <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                        <h4 className="font-bold text-lg mb-4 text-slate-900">Table of Contents</h4>
                        <nav className="flex flex-col gap-3">
                            {headings.map((heading: string, i: number) => {
                                const id = heading.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
                                return (
                                    <a 
                                        key={i} 
                                        href={`#${id}`} 
                                        className="text-sm text-slate-500 hover:text-blue-600 hover:pl-2 transition-all duration-300 border-l-2 border-transparent hover:border-blue-200 pl-0"
                                    >
                                        {heading}
                                    </a>
                                )
                            })}
                        </nav>
                    </div>
                )}

                {/* The Sales Card */}
                <SalesCard />
            </aside>
          </div>
          
          {/* Mobile Sales Card (Visible only on small screens) */}
          <div className="lg:hidden mt-12 max-w-lg mx-auto">
            <SalesCard />
          </div>

        </div>
      </article>

      <Footer />
    </main>
  );
}