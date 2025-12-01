import Image from "next/image"

export function Footer() {
  return (
    <footer className="py-6 bg-cream border-t border-primary/10">
      <div className="flex flex-col items-center gap-3 px-4">
        <Image src="/images/isotipo-20color.png" alt="CASACUSIA" width={40} height={40} />
        <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
          <a href="https://cartas.casacusia.org" className="hover:text-primary transition-colors">
            cartas.casacusia.org
          </a>
          <span>·</span>
          <a href="https://casacusia.org" className="hover:text-primary transition-colors">
            casacusia.org
          </a>
        </div>
      </div>
    </footer>
  )
}
