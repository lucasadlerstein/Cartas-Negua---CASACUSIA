"use client"

import { Flame, Users, Heart, Gift, Sparkles, MessageCircle, Ear, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const suits = [
  { icon: "🪙", name: "Oro", adapted: "Pila de Oro" },
  { icon: "🎤", name: "Basto", adapted: "Micrófono de Basto" },
  { icon: "🦻", name: "Espada", adapted: "Audífono de Espada" },
  { icon: "🐚", name: "Copa", adapted: "Copa de Cóclea" },
]

const dynamics = [
  { name: "Clásica", desc: "Sacá una carta, respondé y pasá." },
  { name: "Elegida", desc: "Todas a la mesa y elegí cuál querés responder." },
  { name: "Regalada", desc: "Dásela a otro para que responda." },
  { name: "Espejo", desc: "Respondé en nombre de otra persona." },
  { name: "Caminante", desc: "En grupos grandes. Caminá, cruzate con alguien, respondé e intercambiá tu carta." },
  { name: "Un minuto", desc: "Agarren sus cartas, y cada uno responde en 60 segundos." },
]

const audiences = [
  { icon: Users, text: "Amigos y familia" },
  { icon: Heart, text: "Escuelas y grupos" },
  { icon: MessageCircle, text: "Equipos de trabajo" },
  { icon: Sparkles, text: "Recién conocidos" },
]

export function CardStack() {
  return (
    <div className="flex flex-col items-center px-4 py-8 md:py-12">
      {/* Card 1: Hero */}
      <div className="card-item w-full max-w-md md:max-w-lg bg-gradient-to-br from-primary to-[#e67a2c] text-white rounded-3xl p-8 md:p-12 shadow-2xl mb-6 transform rotate-[-1deg]">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Flame className="w-16 h-16 text-yellow animate-pulse" />
            <Flame className="w-12 h-12 text-white/80 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-[pulse_1.5s_ease-in-out_infinite]" />
            <Flame className="w-8 h-8 text-pink absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[40%] animate-[pulse_2s_ease-in-out_infinite]" />
            {/* Chispas decorativas */}
            <span className="absolute -top-2 -left-4 w-2 h-2 bg-yellow rounded-full animate-[ping_2s_ease-in-out_infinite]" />
            <span className="absolute -top-1 right-0 w-1.5 h-1.5 bg-white rounded-full animate-[ping_2.5s_ease-in-out_infinite_0.5s]" />
            <span className="absolute top-2 -right-5 w-2 h-2 bg-pink rounded-full animate-[ping_3s_ease-in-out_infinite_1s]" />
          </div>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-center leading-tight mb-4 text-balance">Cartas Neguá</h1>
        <p className="text-center text-white/90 text-lg md:text-xl font-medium mb-8">
          Una dinámica de cartas para escucharnos mejor.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">50 naipes con palos</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">A beneficio de Casacusia</span>
        </div>
        <div className="flex flex-col gap-3">
          <Button size="lg" className="w-full bg-white text-primary hover:bg-white/90 font-semibold rounded-xl" asChild>
            <a target="_blank" href="https://instagram.com/casacusia.ong">Conseguir el juego</a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full border-2 border-white text-white hover:bg-white/10 bg-transparent font-semibold rounded-xl"
            asChild
          >
            <a target="_blank" href="https://donar.casacusia.org">Apoyar a CASACUSIA</a>
          </Button>
        </div>
      </div>

      {/* Card 2: Qué es */}
      <div className="card-item w-full max-w-md md:max-w-lg bg-white rounded-3xl p-8 md:p-10 shadow-xl mb-6 transform rotate-[0.5deg] border-4 border-cream">
        <div className="w-12 h-12 bg-violet/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
          <MessageCircle className="w-6 h-6 text-violet" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-4 text-foreground">¿Qué es este mazo?</h2>
        <p className="text-center text-muted-foreground leading-relaxed">
          Una excusa para encontrarnos, vernos y hablar de lo que importa. Invita a conversaciones profundas y a mirar
          la accesibilidad desde un lugar cercano. <br />
          <strong>Juzgar es la única forma de perder.</strong>
        </p>
      </div>

      {/* Card 3: Por qué Neguá */}
      <div className="card-item w-full max-w-md md:max-w-lg bg-gradient-to-br from-yellow to-[#ffcc4d] rounded-3xl p-8 md:p-10 shadow-xl mb-6 transform rotate-[-0.8deg]">
        <div className="flex justify-center mb-4">
          <Flame className="w-10 h-10 text-yellow-foreground" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-4 text-yellow-foreground">¿Por qué Neguá?</h2>
        <p className="text-center text-yellow-foreground/80 leading-relaxed">
          El nombre viene de un cuento de Eduardo Galeano sobre un pueblo donde las personas podían verse como
          fueguitos. Cada carta es una chispa para ver nuestro fuego y el de los demás.
        </p>
      </div>

      {/* Card 4: Cómo se juega */}
      <div className="card-item w-full max-w-md md:max-w-lg bg-white rounded-3xl p-8 md:p-10 shadow-xl mb-6 transform rotate-[0.3deg] border-4 border-turquoise/20">
        <div className="w-12 h-12 bg-turquoise/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
          <Sparkles className="w-6 h-6 text-turquoise" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-6 text-foreground">¿Cómo se juega?</h2>
        <p className="text-center text-muted-foreground mb-6">
          Elegí una dinámica, levantá una carta... y el juego hace el resto.
        </p>
        <div className="grid grid-cols-2 gap-3">
          {dynamics.map((d) => (
            <div key={d.name} className="bg-gradient-to-br from-turquoise/5 to-turquoise/10 rounded-xl p-3 text-center">
              <p className="font-semibold text-sm text-foreground">{d.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{d.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6 italic">
          Cada grupo puede inventar su propia forma de jugar.
        </p>
      </div>

      {/* Card 5: Qué trae */}
      <div className="card-item w-full max-w-md md:max-w-lg bg-gradient-to-br from-violet to-[#6a4cd4] text-white rounded-3xl p-8 md:p-10 shadow-xl mb-6 transform rotate-[-0.5deg]">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
          <Ear className="w-6 h-6" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-6">¿Qué trae el mazo?</h2>
        <p className="text-center text-white/80 mb-6">
          50 cartas con preguntas. Naipes españoles con palos para que puedas jugar a lo que quieras:
        </p>
        <div className="grid grid-cols-2 gap-3">
          {suits.map((suit) => (
            <div key={suit.name} className="bg-white/10 rounded-xl p-3 text-center">
              <span className="text-2xl">{suit.icon}</span>
              <p className="text-sm font-medium mt-1">{suit.adapted}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Card 6: Para quién */}
      <div className="card-item w-full max-w-md md:max-w-lg bg-white rounded-3xl p-8 md:p-10 shadow-xl mb-6 transform rotate-[0.7deg] border-4 border-pink/20">
        <div className="w-12 h-12 bg-pink/10 rounded-xl flex items-center justify-center mb-4 mx-auto">
          <Heart className="w-6 h-6 text-pink" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-6 text-foreground">¿Para quién es?</h2>
        <div className="space-y-3">
          {audiences.map((a) => (
            <div key={a.text} className="flex items-center gap-3 bg-pink/5 rounded-xl p-3">
              <a.icon className="w-5 h-5 text-pink flex-shrink-0" />
              <span className="text-foreground">{a.text}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6">
          No hace falta saber de discapacidad. El juego enseña mientras jugás.
        </p>
      </div>

      {/* Card 7: CASACUSIA */}
      <div className="card-item w-full max-w-md md:max-w-lg bg-cream rounded-3xl p-8 md:p-10 shadow-xl mb-6 transform rotate-[-0.3deg] border-4 border-primary/20">
        <div className="flex justify-center mb-4">
          <Image src="/images/isotipo-20color.png" alt="CASACUSIA" width={60} height={60} />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-4 text-foreground">CASACUSIA</h2>
        <p className="text-center text-muted-foreground leading-relaxed mb-6">
          Una ONG que acompaña a personas con hipoacusia para que no vivan su discapacidad en soledad. Cartas Neguá es
          uno de nuestros proyectos para una sociedad más consciente.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <a
            target="_blank"
            href="https://linktr.ee/casacusia"
            className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
          >
            Redes
          </a>
          <a
            target="_blank"
            href="https://forms.gle/oKWFaQhNHmBd6oUQ7"
            className="bg-violet/10 text-violet px-4 py-2 rounded-full text-sm font-medium hover:bg-violet/20 transition-colors"
          >
            Contanos tu experiencia
          </a>
        </div>
      </div>

      <div
        id="donar"
        className="card-item w-full max-w-md md:max-w-lg bg-gradient-to-br from-pink via-[#ff4d88] to-primary text-white rounded-3xl p-8 md:p-10 shadow-2xl mb-6 transform rotate-[0.5deg] relative overflow-hidden"
      >
        {/* Decoración de fondo */}
        <div className="absolute top-4 right-4 opacity-20">
          <Flame className="w-24 h-24" />
        </div>
        <div className="absolute bottom-4 left-4 opacity-20">
          <Heart className="w-16 h-16" />
        </div>

        <div className="relative z-10">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-2xl">
              <Gift className="w-12 h-12" />
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">Hacé circular el fuego</h2>
          <p className="text-center text-white/80 text-sm mb-6">Ayudá a que este proyecto llegue a más personas</p>

          <div className="space-y-4 mb-8">
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <p className="font-semibold mb-1">Regalá tu mazo</p>
              <p className="text-white/80 text-sm">A una escuela, amigo, pareja, prima o quien quieras.</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <p className="font-semibold mb-1">Doná a CASACUSIA</p>
              <p className="text-white/80 text-sm">Apoyá este y otros proyectos de la ONG.</p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
              <p className="font-semibold mb-1">Compartí en redes</p>
              <p className="text-white/80 text-sm">Subí una foto jugando y etiquetanos.</p>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col gap-3 mb-6">
            <Button
              size="lg"
              className="w-full bg-white text-pink hover:bg-white/90 font-bold rounded-xl text-base"
              asChild
            >
              <a href="https://donar.casacusia.org" target="_blank" rel="noopener noreferrer">
                Quiero donar
              </a>
            </Button>
            <Button
              size="lg"
              className="w-full bg-violet hover:bg-violet/90 text-white font-bold rounded-xl text-base"
              asChild
            >
              <a href="https://wa.me/5491133301464?text=Quiero%20conseguir%20Cartas%20Negua">Regalar otro mazo</a>
            </Button>
          </div>

          {/* Instagram destacado */}
          <div className="bg-white rounded-2xl p-4 text-center">
            <p className="text-foreground text-sm font-medium mb-2">Conocé más sobre CASACUSIA</p>
            <a
              href="https://instagram.com/CASACUSIA.ong"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white px-6 py-3 rounded-full font-bold text-base hover:opacity-90 transition-opacity"
            >
              <Instagram className="w-5 h-5" />
              @CASACUSIA.ong
            </a>
          </div>
        </div>
      </div>

      {/* Card 9: CTA Final */}
      <div
        id="conseguir-juego"
        className="card-item w-full max-w-md md:max-w-lg bg-gradient-to-br from-turquoise to-[#00a89a] text-white rounded-3xl p-8 md:p-10 shadow-xl mb-6 transform rotate-[-0.4deg]"
      >
        <div className="flex justify-center mb-4">
          <Flame className="w-10 h-10" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-4">Sigamos encendiendo fueguitos</h2>
        <p className="text-center text-white/90 mb-8">Gracias por jugar, por escuchar y por animarte a preguntar.</p>
        <div className="flex flex-col gap-3">
          <Button
            size="lg"
            className="w-full bg-white text-turquoise hover:bg-white/90 font-semibold rounded-xl"
            asChild
          >
            <a href="https://wa.me/5491133301464?text=Quiero%20conseguir%20Cartas%20Negua" target="_blank" rel="noopener noreferrer">
              Conseguir un mazo
            </a>
          </Button>
        </div>
      </div>

      {/* Card 10: Cuento Fueguitos */}
      <div className="card-item w-full max-w-md md:max-w-lg bg-foreground text-white rounded-3xl p-8 md:p-10 shadow-xl transform rotate-[0.2deg]">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Flame className="w-12 h-12 text-primary animate-pulse" />
            <Flame className="w-8 h-8 text-yellow absolute -right-3 -top-1 opacity-80 animate-[pulse_1.5s_ease-in-out_infinite]" />
            <Flame className="w-6 h-6 text-pink absolute -left-2 top-2 opacity-60 animate-[pulse_2s_ease-in-out_infinite]" />
          </div>
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-center mb-2">El mundo</h2>
        <p className="text-center text-white/60 text-sm mb-6">Eduardo Galeano</p>
        <div className="space-y-4 text-white/80 text-center leading-relaxed italic">
          <p>Un hombre del pueblo de Neguá, en la costa de Colombia, pudo subir al alto cielo.</p>
          <p>
            A la vuelta, contó. Dijo que había contemplado, desde allá arriba, la vida humana. Y dijo que somos un mar
            de fueguitos.
          </p>
          <p className="text-white">—El mundo es eso —reveló—. Un montón de gente, un mar de fueguitos.</p>
          <p>Cada persona brilla con luz propia entre todas las demás. No hay dos fuegos iguales.</p>
          <p>
            Hay fuegos grandes y fuegos chicos y fuegos de todos los colores. Hay gente de fuego sereno, que ni se
            entera del viento, y gente de fuego loco, que llena el aire de chispas.
          </p>
          <p>
            Algunos fuegos, fuegos bobos, no alumbran ni queman; pero otros arden la vida con tantas ganas que no se
            puede mirarlos sin parpadear, y quien se acerca, se enciende.
          </p>
        </div>
        <div className="mt-8 pt-6 border-t border-white/20 text-center">
          <p className="text-white/60 text-sm">Este mazo es a beneficio de CASACUSIA</p>
          <p className="text-primary font-medium mt-1">cartas.casacusia.org</p>
        </div>
      </div>
    </div>
  )
}
