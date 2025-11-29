import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookCheck, Bot, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Logo } from '@/components/dashboard/logo';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(image => image.id === 'login-hero');

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <header className="px-4 lg:px-6 h-14 flex items-center">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <Logo className="h-6 w-6" />
          <span className="sr-only">EduAI</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Login
          </Link>
          <Button asChild>
            <Link href="/login">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={600}
                  height={400}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Kelas Cerdas Masa Depan
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    EduAI memberdayakan pengajar dan melibatkan siswa dengan ringkasan bertenaga AI dan penilaian otomatis.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/login">
                      Mulai
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Fitur Unggulan</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Belajar Lebih Cerdas, Bukan Lebih Keras</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Platform kami menawarkan alat bantu canggih untuk menyederhanakan pembuatan konten dan proses penilaian, sehingga menghemat waktu Anda dan meningkatkan hasil belajar.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                  <BookCheck className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Ringkasan AI</h3>
                <p className="text-sm text-muted-foreground">
                  Secara otomatis menghasilkan ringkasan yang ringkas dari modul kursus dan materi bacaan yang panjang.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                  <Bot className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Penilaian Otomatis</h3>
                <p className="text-sm text-muted-foreground">
                  AI kami menilai tugas berdasarkan kata kunci yang Anda berikan, menawarkan umpan balik yang konsisten dan tidak bias.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                  <GraduationCap className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Banding Nilai</h3>
                <p className="text-sm text-muted-foreground">
                  Siswa dapat mengajukan banding atas nilai AI mereka, yang akan diteruskan ke guru untuk ditinjau secara manual.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 EduAI. Semua Hak Dilindungi Undang-Undang.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Ketentuan Layanan
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privasi
          </Link>
        </nav>
      </footer>
    </div>
  );
}
