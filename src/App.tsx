import { useState, useEffect } from 'react';
import React from 'react';
import { ChevronDown, Heart, MessageCircle, Sparkles, Lock, X } from 'lucide-react';

const notifications = [
  'https://editoraelemento.com.br/wp-content/uploads/2025/12/18.png',
  'https://editoraelemento.com.br/wp-content/uploads/2025/12/17.png',
  'https://editoraelemento.com.br/wp-content/uploads/2025/12/16.png',
  'https://editoraelemento.com.br/wp-content/uploads/2025/12/15.png',
  'https://editoraelemento.com.br/wp-content/uploads/2025/12/14.png',
];

function NotificationToast() {
  const [notifications, setNotifications] = useState([
    { id: 0, image: 'https://editoraelemento.com.br/wp-content/uploads/2025/12/18.png' },
  ]);
  const [nextId, setNextId] = useState(1);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const imageUrls = [
    'https://editoraelemento.com.br/wp-content/uploads/2025/12/18.png',
    'https://editoraelemento.com.br/wp-content/uploads/2025/12/17.png',
    'https://editoraelemento.com.br/wp-content/uploads/2025/12/16.png',
    'https://editoraelemento.com.br/wp-content/uploads/2025/12/15.png',
    'https://editoraelemento.com.br/wp-content/uploads/2025/12/14.png',
  ];

  useEffect(() => {
    const addNotificationTimer = setInterval(() => {
      const newImage = imageUrls[nextId % imageUrls.length];
      setNotifications((prev) => [...prev, { id: nextId, image: newImage }]);
      setNextId((prev) => prev + 1);
    }, 8000);

    return () => clearInterval(addNotificationTimer);
  }, [nextId]);

  useEffect(() => {
    if (notifications.length > 0 && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, [notifications]);

  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="https://editoraelemento.com.br/wp-content/uploads/2025/12/message-notification-190034.mp3"
        preload="auto"
      />
      <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
        {notifications.map((notif) => (
          <NotificationItem
            key={notif.id}
            id={notif.id}
            image={notif.image}
            onRemove={() => removeNotification(notif.id)}
          />
        ))}
      </div>
    </>
  );
}

function NotificationItem({
  id,
  image,
  onRemove,
}: {
  id: number;
  image: string;
  onRemove: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onRemove, 4000);
    return () => clearTimeout(timer);
  }, [onRemove]);

  return (
    <div className="animate-slide-down pointer-events-auto mb-3">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-xs mx-auto">
        <img
          src={image}
          alt="Notification"
          className="w-full h-auto block"
          onError={(e) => {
            console.error('Image failed to load:', image);
          }}
        />
      </div>
    </div>
  );
}

function App() {
  const [stage, setStage] = useState(1);

  const scrollToNextSection = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <NotificationToast />
      <div>
        {stage === 1 && <Stage1 onContinue={() => setStage(2)} scrollToNext={scrollToNextSection} />}
        {stage === 2 && <Stage2 onContinue={() => setStage(3)} />}
        {stage === 3 && <Stage3 />}
      </div>
    </div>
  );
}

function Stage1({ onContinue, scrollToNext }: { onContinue: () => void; scrollToNext: () => void }) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Ele esfriou, sumiu ou te trocou?
            <span className="block mt-4 text-amber-700">
              Aqui está a mensagem que faz qualquer homem sentir sua falta em até 24 horas
            </span>
            <span className="block mt-2 text-3xl md:text-4xl text-gray-700">
              — sem você correr atrás.
            </span>
          </h1>

          <img src="https://imgur.com/oemYznY.png" alt="Coração" className="w-64 h-64 mx-auto mt-8 object-contain" />

          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Sem parecer carente, sem textão humilhante e sem precisar implorar.<br />
            <span className="font-semibold text-amber-700 mt-4 block">
              Por apenas R$10, você acessa a mensagem cirúrgica que ativa o ponto emocional que ele não consegue ignorar, mesmo que esteja com outra.
            </span>
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 max-w-2xl mx-auto mt-12">
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">❌</span>
                <p className="text-lg text-gray-700 font-medium">Chega de sentir que está sendo deixada de lado</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">❌</span>
                <p className="text-lg text-gray-700 font-medium">Chega de tentar adivinhar o que ele pensa</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">❌</span>
                <p className="text-lg text-gray-700 font-medium">Chega de mandar mensagem e ser ignorada</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-xl text-gray-800 font-semibold mb-6">
                Agora é sobre recuperar sua postura e fazer ele sentir sua falta — em horas, não semanas.
              </p>

              <p className="text-lg text-gray-600 mb-6">Acordo feito? Então prossiga 👇</p>

              <button
                onClick={() => {
                  scrollToNext();
                  setTimeout(onContinue, 800);
                }}
                className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-4 px-8 rounded-xl text-xl transition-all transform hover:scale-105 shadow-lg"
              >
                Continuar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stage2({ onContinue }: { onContinue: () => void }) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, []);

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      setTimeout(onContinue, 800);
    }, 500);
  };

  return (
    <div className="min-h-screen px-4 py-16">
      <audio
        ref={audioRef}
        src="https://editoraelemento.com.br/wp-content/uploads/2025/12/romantic-piano-431010.mp3"
        preload="auto"
        loop
      />
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <img src="https://imgur.com/7uAg5ru.png" alt="Decorative" className="w-64 h-64 mx-auto mb-6 object-contain" />
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            A verdade é simples: nenhum textão, indireta ou tentativa de conversar vai fazer ele voltar…
            <span className="block mt-4 text-amber-700">mas uma única frase estratégica pode.</span>
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-12">
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <p className="text-xl leading-relaxed">
              Você chega em casa, joga a bolsa no sofá e sente aquele <strong>silêncio pesado</strong>.
              <br />Ele não respondeu. De novo.
            </p>

            <p className="text-xl leading-relaxed">
              No fundo, você sabe que não é só sobre a mensagem…<br />
              …é sobre a <strong>sensação de estar perdendo alguém que antes parecia seu</strong>.
            </p>

            <p className="text-xl leading-relaxed">
              E quanto mais você tenta agir normal, mais ele se distancia.<br />
              Finge que está ocupado.<br />
              Finge que não viu.<br />
              <strong>Finge que você não existe.</strong>
            </p>

            <div className="bg-yellow-50 rounded-xl p-6 my-8 border-l-4 border-amber-700">
              <p className="text-xl leading-relaxed">
                Até que um dia, enquanto tentava entender o que fazer, você encontra uma descoberta simples — quase óbvia — mas que ninguém te contou:
              </p>
              <p className="text-2xl font-bold text-amber-800 mt-4">
                Homens não reagem à lógica.<br />
                Eles reagem à dúvida emocional.
              </p>
            </div>

            <p className="text-xl leading-relaxed">
              Uma mulher que entende isso não briga, não cobra, não implora.<br />
              <strong>Ela aciona o gatilho de percepção de perda.</strong>
            </p>

            <div className="bg-gradient-to-r from-amber-700 to-orange-600 rounded-xl p-8 text-white my-8">
              <MessageCircle className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Foi assim que nasceu a Mensagem da Virada.</h3>
              <p className="text-lg leading-relaxed">
                Um protocolo extremamente simples, baseado em gatilhos emocionais que ativam no homem uma sensação que ele tenta esconder:
              </p>
              <p className="text-2xl font-bold mt-4">
                👉 "E se eu realmente estiver perdendo ela?"
              </p>
            </div>

            <p className="text-xl leading-relaxed">
              Especialistas em comportamento masculino e centenas de relatos mostram o mesmo padrão:
            </p>

            <div className="space-y-4 my-8">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">⚙️</span>
                <p className="text-xl font-semibold">Ele volta a te procurar</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">⚙️</span>
                <p className="text-xl font-semibold">Ele fica confuso com o próprio comportamento</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">⚙️</span>
                <p className="text-xl font-semibold">Ele passa a sentir a sua falta — mesmo que esteja com outra</p>
              </div>
            </div>

            <p className="text-xl leading-relaxed italic">
              Não porque você pediu.<br />
              Mas porque você <strong>deixou algo nele em aberto</strong>.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-8">
            Agora seja sincera…
            <span className="block mt-2">
              Se eu liberar essa mensagem e todas as variações por apenas R$ 10,00 pra você testar hoje, você aceita?
            </span>
          </h3>

          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <button
              onClick={() => handleOptionClick('doubt')}
              className={`py-6 px-8 rounded-xl text-xl font-bold transition-all transform hover:scale-105 ${
                selectedOption === 'doubt'
                  ? 'bg-gray-800 text-white shadow-2xl scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg'
              }`}
            >
              🤔 Duvido, mas quero ver
            </button>
            <button
              onClick={() => handleOptionClick('now')}
              className={`py-6 px-8 rounded-xl text-xl font-bold transition-all transform hover:scale-105 ${
                selectedOption === 'now'
                  ? 'bg-amber-700 text-white shadow-2xl scale-105'
                  : 'bg-amber-600 text-white hover:bg-amber-700 shadow-lg'
              }`}
            >
              🔥 Quero só se for agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stage3() {
  return (
    <div className="min-h-screen px-4 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-yellow-100 rounded-full p-4 mb-6">
            <Lock className="w-12 h-12 text-amber-700" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Recupere sua presença emocional na vida dele em até 24 horas com uma única mensagem
            <span className="block mt-4 text-amber-700">
              — e evite a sensação de ser ignorada por alguém que deveria te escolher.
            </span>
          </h2>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Perguntas Frequentes
          </h3>

          <div className="space-y-6">
            <FAQItem
              number="1"
              question="Preciso ter experiência para usar essa mensagem certa?"
              answer="Nada disso. É só copiar, colar e enviar seguindo o áudio explicativo."
            />
            <FAQItem
              number="2"
              question="Esse protocolo é realmente seguro e não me coloca como desesperada?"
              answer="Sim. Ele foi criado exatamente para manter sua postura intacta."
            />
            <FAQItem
              number="3"
              question="Em quanto tempo eu começo a ver alguma reação dele?"
              answer="A maioria das mulheres sente movimento emocional em até 24 horas."
            />
            <FAQItem
              number="4"
              question="Funciona mesmo pra quem já tentou conversar, abriu o coração e nada mudou?"
              answer="Sim. Justamente porque a Mensagem da Virada usa gatilhos diferentes do 'conversar normal'."
            />
            <FAQItem
              number="5"
              question="Vou precisar mudar minha rotina ou ficar esperando ele responder?"
              answer="Não. Você envia e segue sua vida. O poder está justamente nisso."
            />
            <FAQItem
              number="6"
              question="E se ele não reagir de primeira? Posso perder meu dinheiro?"
              answer="Você não perde nada. O material mostra exatamente o que fazer em cada cenário."
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-amber-700 to-orange-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-12">
          <div className="text-center mb-8">
            <Lock className="w-16 h-16 mx-auto mb-4 animate-pulse" />
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              SEGREDO OCULTO REVELADO 🔒
            </h3>
            <p className="text-xl">
              "Sei que a Mensagem da Virada já vai te ajudar, mas quero te dar mais poder ainda…"
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-xl p-8 mb-8">
            <p className="text-xl mb-6 font-semibold">Você pode acessar agora mesmo:</p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">📘</span>
                <p className="text-lg"><strong>Mensagem da Virada</strong> (produto principal)</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🎁</span>
                <p className="text-lg"><strong>Bônus 1:</strong> Variações para "ele sumiu", "está frio", "está com outra" e "ex indiferente"</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🎁</span>
                <p className="text-lg"><strong>Bônus 2:</strong> Áudio sobre como enviar sem parecer carente</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-2xl">🎁</span>
                <p className="text-lg"><strong>Bônus 3:</strong> Mini-protocolo do que fazer após enviar — mesmo se ele não responder</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur rounded-xl p-8 mb-8">
            <p className="text-xl mb-4 font-semibold">Funciona para qualquer mulher que:</p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">✔️</span>
                <p className="text-lg">se sente ignorada</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">✔️</span>
                <p className="text-lg">quer recuperar sua postura</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-2xl">✔️</span>
                <p className="text-lg">quer virar o jogo sem implorar</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-3xl font-bold mb-6">Tudo isso por apenas R$ 14,90</p>
            <div className="space-y-4">
              <a href="https://www.ggcheckout.com/checkout/v2/FUeLba7Sel1jWt98JTZy" target="_blank" rel="noopener noreferrer" className="block" onClick={() => window.scrollTo(0, 0)}>
                <button className="w-full bg-white text-amber-700 hover:bg-yellow-50 font-bold py-6 px-8 rounded-xl text-2xl transition-all transform hover:scale-105 shadow-xl">
                  🔥 Quero o acesso completo por R$ 14,90
                </button>
              </a>
              <a href="https://www.ggcheckout.com/checkout/v2/62KghNzMPcwx4xOTy3JD" target="_blank" rel="noopener noreferrer" className="block">
                <button className="w-full bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold py-4 px-8 rounded-xl text-lg transition-all">
                  Não, obrigado. Quero apenas o básico.
                </button>
              </a>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-amber-800 font-semibold text-lg flex items-center justify-center space-x-2">
            <Sparkles className="w-5 h-5" />
            <span>Oferta exclusiva disponível apenas nesta página.</span>
            <Sparkles className="w-5 h-5" />
          </p>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ number, question, answer }: { number: string; question: string; answer: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-amber-700 text-white rounded-full flex items-center justify-center font-bold text-lg">
            {number}
          </div>
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-bold text-gray-900 mb-2">{question}</h4>
          <p className="text-gray-700">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
