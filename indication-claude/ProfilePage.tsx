import { useState } from 'react';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { ArrowLeft, Heart, Video, MessageCircle, Gift, Crown, Lock, Phone, Star } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type GalleryTab = 'galerie' | 'packs' | 'abonnes';
type SubscriptionPlan = 'normal' | 'plus' | null;

interface OutletContext {
  openChat: (id: number) => void;
}

// ─── Données mock (à remplacer par API) ───────────────────────────────────────

const MOCK_CREATOR = {
  id: 1,
  username: 'luna_star',
  name: 'Luna Star',
  verified: true,
  isLive: true,
  liveId: '1',
  bio: 'Bonjour à tous 🌸 Je partage mes moments les plus intimes avec vous. Contenu exclusif chaque jour ✨',
  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  banner: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=1200&q=80',
  followers: '48k',
  posts: 342,
  rank: 'Top 1%',
  messageCost: 50,
  subscriptionNormalPrice: 500,
  subscriptionPlusPrice: 1000,
};

const GALLERY_FREE = [
  { id: 1, url: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&q=80', locked: false },
  { id: 2, url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80', locked: false },
  { id: 3, url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80', locked: true, price: 200 },
  { id: 4, url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80', locked: true, price: 200 },
  { id: 5, url: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&q=80', locked: true, price: 350 },
  { id: 6, url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80', locked: true, price: 350 },
];

const PACKS = [
  { id: 1, title: '🔥 Pack Intense', desc: 'Scène hot + jouet', price: 800 },
  { id: 2, title: '🎭 Pack Cosplay', desc: 'Tenue + roleplay complet', price: 500 },
  { id: 3, title: '💦 Pack Bain', desc: 'Session bain exclusive', price: 600 },
  { id: 4, title: '👙 Pack Plage', desc: 'Shooting plage privé', price: 400 },
];

const ABONNES_GALLERY = [
  'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=400&q=80',
  'https://images.unsplash.com/photo-1483706571191-85c0c76b1947?w=400&q=80',
  'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80',
];

const PRIVATE_OFFERS = [
  { id: 1, type: 'call' as const, title: '📞 Appel Privé', options: [{ duration: '15 min', price: 400 }, { duration: '30 min', price: 700 }] },
  { id: 2, type: 'live' as const, title: '🎥 Live Privé', options: [{ duration: '30 min', price: 600 }, { duration: '1h', price: 1000 }] },
];

const SHOWS = [
  { id: 1, title: 'Scène hot', desc: 'Performance complète', price: 1200 },
  { id: 2, title: 'Jouet + instructions', desc: 'Session guidée', price: 1500 },
  { id: 3, title: 'Striptease', desc: 'Show progressif', price: 900 },
];

// ─── Composant principal ───────────────────────────────────────────────────────

export const ProfilePage = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const { openChat } = useOutletContext<OutletContext>();

  const [activeTab, setActiveTab]               = useState<GalleryTab>('galerie');
  const [subscription, setSubscription]         = useState<SubscriptionPlan>(null);
  const [userCredits]                           = useState(350); // mock solde
  const [modal, setModal]                       = useState<string | null>(null);
  const [selectedItem, setSelectedItem]         = useState<any>(null);

  const creator = MOCK_CREATOR; // En prod → fetch par username

  const handleMessage = () => {
    if (userCredits >= creator.messageCost) {
      openChat(creator.id);
    } else {
      setModal('insufficient');
    }
  };

  const handleSubscribe = (plan: SubscriptionPlan) => {
    setSubscription(plan);
    setModal(null);
  };

  return (
    <div className="-mx-8 -mt-0">

      {/* ── Bouton retour ── */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors px-8 py-4"
      >
        <ArrowLeft size={18} /> Retour
      </button>

      {/* ── BANNIÈRE ── */}
      <div className="relative h-56 overflow-hidden">
        <img src={creator.banner} alt="bannière" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {creator.isLive && (
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            EN LIVE
          </div>
        )}
      </div>

      {/* ── HERO INFO ── */}
      <div className="px-8">
        {/* Avatar qui chevauche la bannière */}
        <div className="flex items-end justify-between -mt-12 mb-4">
          <div className="relative">
            <img
              src={creator.avatar}
              alt={creator.name}
              className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-lg"
            />
            {creator.isLive && (
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full" />
            )}
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-2 mb-1">
            {/* Message */}
            <button
              onClick={handleMessage}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-semibold transition-colors"
            >
              <MessageCircle size={16} />
              Message
              <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">
                {creator.messageCost}🪙
              </span>
            </button>

            {/* Tip */}
            <button
              onClick={() => setModal('tip')}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm font-semibold transition-colors"
            >
              <Gift size={16} /> Tip
            </button>

            {/* Live */}
            {creator.isLive ? (
              <button
                onClick={() => navigate(`/live/${creator.liveId}`)}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-bold transition-colors"
              >
                <Video size={16} /> Rejoindre le Live
              </button>
            ) : (
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-500 rounded-xl text-sm font-semibold cursor-not-allowed">
                <Video size={16} /> Hors ligne
              </button>
            )}

            {/* S'abonner */}
            {subscription ? (
              <button
                onClick={() => setModal('manage')}
                className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-300 text-amber-700 rounded-xl text-sm font-bold transition-colors hover:bg-amber-100"
              >
                <Crown size={16} />
                Abonné {subscription === 'plus' ? 'Plus' : 'Normal'} — Gérer
              </button>
            ) : (
              <button
                onClick={() => setModal('subscribe')}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-600 text-white rounded-xl text-sm font-bold transition-all hover:opacity-90 shadow-md"
              >
                <Crown size={16} /> S'abonner
              </button>
            )}
          </div>
        </div>

        {/* Nom + stats */}
        <h1 className="text-2xl font-bold text-gray-900">
          {creator.name}
          {creator.verified && <span className="ml-2 text-amber-500">✦</span>}
        </h1>
        <p className="text-gray-500 text-sm mb-2">@{creator.username}</p>
        <p className="text-gray-700 text-sm mb-4 max-w-xl">{creator.bio}</p>

        <div className="flex gap-6 text-sm text-gray-600 mb-8">
          <span><strong className="text-black">❤️ {creator.followers}</strong> abonnés</span>
          <span><strong className="text-black">🎬 {creator.posts}</strong> posts</span>
          <span><strong className="text-black">💎 {creator.rank}</strong></span>
        </div>
      </div>

      {/* ── GALERIE ── */}
      <div className="px-8">
        {/* Onglets */}
        <div className="flex gap-0 border-b border-gray-200 mb-6">
          {(['galerie', 'packs', 'abonnes'] as GalleryTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-400 hover:text-gray-700'
              }`}
            >
              {tab === 'galerie' && '📷 Galerie'}
              {tab === 'packs' && '🔒 Packs Privés'}
              {tab === 'abonnes' && '👑 Abonnés'}
            </button>
          ))}
        </div>

        {/* ── Onglet Galerie ── */}
        {activeTab === 'galerie' && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-12">
            {GALLERY_FREE.map((item) => (
              <div
                key={item.id}
                className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group"
                onClick={() => item.locked && (setSelectedItem(item), setModal('unlock'))}
              >
                <img
                  src={item.url}
                  alt=""
                  className={`w-full h-full object-cover transition-transform group-hover:scale-105 ${item.locked ? 'blur-md' : ''}`}
                />
                {item.locked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30">
                    <Lock size={28} className="text-white mb-2" />
                    <span className="text-white font-bold text-sm">{item.price}🪙</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── Onglet Packs Privés ── */}
        {activeTab === 'packs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {PACKS.map((pack) => (
              <div key={pack.id} className="border border-gray-200 rounded-2xl p-5 hover:border-amber-300 transition-colors">
                <h3 className="font-bold text-lg mb-1">{pack.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{pack.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-amber-600">{pack.price}🪙</span>
                  <button
                    onClick={() => { setSelectedItem(pack); setModal('unlock-pack'); }}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-sm font-bold transition-colors"
                  >
                    Débloquer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── Onglet Abonnés ── */}
        {activeTab === 'abonnes' && (
          <>
            {subscription ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-12">
                {ABONNES_GALLERY.map((url, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden">
                    <img src={url} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 gap-4">
                <div className="grid grid-cols-2 gap-3 w-full max-w-xs opacity-50 pointer-events-none">
                  {ABONNES_GALLERY.map((url, i) => (
                    <div key={i} className="aspect-square rounded-2xl overflow-hidden">
                      <img src={url} alt="" className="w-full h-full object-cover blur-xl" />
                    </div>
                  ))}
                </div>
                <Crown size={32} className="text-amber-500" />
                <p className="text-gray-600 font-semibold">Contenu réservé aux abonnés</p>
                <button
                  onClick={() => setModal('subscribe')}
                  className="px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-600 text-white rounded-xl font-bold shadow"
                >
                  💎 S'abonner pour accéder
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── OFFRES PRIVÉES ── */}
      <div className="px-8 mb-16">
        <h2 className="text-xl font-bold mb-6">Offres Privées</h2>

        {/* Appel & Live */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {PRIVATE_OFFERS.map((offer) => (
            <div key={offer.id} className="border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-lg mb-4">{offer.title}</h3>
              <div className="flex gap-3">
                {offer.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelectedItem({ ...offer, selected: opt }); setModal('booking'); }}
                    className="flex-1 border border-gray-200 hover:border-amber-400 rounded-xl p-3 text-center transition-colors group"
                  >
                    <div className="text-sm text-gray-500 mb-1">{opt.duration}</div>
                    <div className="font-bold text-amber-600 group-hover:text-amber-700">{opt.price}🪙</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Shows Privés */}
        <div className="border border-gray-200 rounded-2xl p-5">
          <h3 className="font-bold text-lg mb-4">🔥 Shows Privés</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SHOWS.map((show) => (
              <button
                key={show.id}
                onClick={() => { setSelectedItem(show); setModal('show'); }}
                className="border border-gray-200 hover:border-red-300 rounded-xl p-4 text-left transition-colors group"
              >
                <div className="font-semibold mb-1 group-hover:text-red-500">{show.title}</div>
                <div className="text-xs text-gray-500 mb-3">{show.desc}</div>
                <div className="font-bold text-amber-600">{show.price}🪙</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════ MODALS ════════════════════ */}

      {/* Modal S'abonner */}
      {modal === 'subscribe' && (
        <Modal onClose={() => setModal(null)}>
          <h2 className="text-xl font-bold mb-2">💎 S'abonner à {creator.name}</h2>
          <p className="text-gray-500 text-sm mb-6">Choisissez votre plan</p>
          <div className="grid grid-cols-2 gap-4">
            <PlanCard
              title="Normal"
              price={creator.subscriptionNormalPrice}
              features={['Messages illimités', 'Galerie abonnés', 'Contenu exclusif']}
              onSelect={() => handleSubscribe('normal')}
            />
            <PlanCard
              title="Plus 💎"
              price={creator.subscriptionPlusPrice}
              features={['Tout Normal inclus', 'Appels privés (quota)', 'Lives privés (quota)', 'Badge 💎 spécial']}
              highlight
              onSelect={() => handleSubscribe('plus')}
            />
          </div>
        </Modal>
      )}

      {/* Modal Tip */}
      {modal === 'tip' && (
        <Modal onClose={() => setModal(null)}>
          <h2 className="text-xl font-bold mb-6">🎁 Envoyer un tip à {creator.name}</h2>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[50, 100, 200, 500, 1000].map((amount) => (
              <button
                key={amount}
                onClick={() => setModal(null)}
                className="py-3 border border-gray-200 hover:border-amber-400 hover:bg-amber-50 rounded-xl font-bold text-amber-600 transition-colors"
              >
                {amount}🪙
              </button>
            ))}
            <button className="py-3 border border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-amber-400">
              Autre...
            </button>
          </div>
          <p className="text-xs text-gray-400 text-center">Votre solde : {userCredits}🪙</p>
        </Modal>
      )}

      {/* Modal Crédits insuffisants */}
      {modal === 'insufficient' && (
        <Modal onClose={() => setModal(null)}>
          <div className="text-center py-4">
            <div className="text-4xl mb-4">😕</div>
            <h2 className="text-xl font-bold mb-2">Solde insuffisant</h2>
            <p className="text-gray-500 text-sm mb-6">
              Il vous faut {creator.messageCost}🪙 pour envoyer un message.<br />
              Votre solde : {userCredits}🪙
            </p>
            <button
              onClick={() => navigate('/credits')}
              className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-600 text-white rounded-xl font-bold"
            >
              Acheter des 🪙 crédits
            </button>
          </div>
        </Modal>
      )}

      {/* Modal Débloquer contenu */}
      {modal === 'unlock' && selectedItem && (
        <Modal onClose={() => setModal(null)}>
          <h2 className="text-xl font-bold mb-2">🔒 Débloquer ce contenu</h2>
          <p className="text-gray-500 text-sm mb-6">Accès permanent à ce post</p>
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600">Prix</span>
            <span className="text-2xl font-bold text-amber-600">{selectedItem.price}🪙</span>
          </div>
          <button
            onClick={() => setModal(null)}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-colors"
          >
            Confirmer — {selectedItem.price}🪙
          </button>
        </Modal>
      )}

      {/* Modal Débloquer pack */}
      {modal === 'unlock-pack' && selectedItem && (
        <Modal onClose={() => setModal(null)}>
          <h2 className="text-xl font-bold mb-2">{selectedItem.title}</h2>
          <p className="text-gray-500 text-sm mb-2">{selectedItem.desc}</p>
          <p className="text-xs text-gray-400 mb-6">Accès permanent après achat</p>
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600">Prix</span>
            <span className="text-2xl font-bold text-amber-600">{selectedItem.price}🪙</span>
          </div>
          <button
            onClick={() => setModal(null)}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-colors"
          >
            Débloquer — {selectedItem.price}🪙
          </button>
        </Modal>
      )}

      {/* Modal Réservation */}
      {modal === 'booking' && selectedItem && (
        <Modal onClose={() => setModal(null)}>
          <h2 className="text-xl font-bold mb-2">{selectedItem.title}</h2>
          <p className="text-gray-500 text-sm mb-6">Durée : {selectedItem.selected?.duration}</p>
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600">Prix</span>
            <span className="text-2xl font-bold text-amber-600">{selectedItem.selected?.price}🪙</span>
          </div>
          <p className="text-xs text-gray-400 mb-4">
            Votre demande sera envoyée à {creator.name} qui confirmera sa disponibilité.
          </p>
          <button
            onClick={() => setModal(null)}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-colors"
          >
            Réserver — {selectedItem.selected?.price}🪙
          </button>
        </Modal>
      )}

      {/* Modal Show privé */}
      {modal === 'show' && selectedItem && (
        <Modal onClose={() => setModal(null)}>
          <h2 className="text-xl font-bold mb-2">🔥 {selectedItem.title}</h2>
          <p className="text-gray-500 text-sm mb-6">{selectedItem.desc}</p>
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600">Prix</span>
            <span className="text-2xl font-bold text-amber-600">{selectedItem.price}🪙</span>
          </div>
          <p className="text-xs text-gray-400 mb-4">
            {creator.name} recevra votre demande et devra l'accepter avant que la session commence.
          </p>
          <button
            onClick={() => setModal(null)}
            className="w-full py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold transition-colors"
          >
            Demander ce show — {selectedItem.price}🪙
          </button>
        </Modal>
      )}
    </div>
  );
};

// ─── Composants utilitaires ────────────────────────────────────────────────────

const Modal = ({ children, onClose }: { children: React.ReactNode; onClose: () => void }) => (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
    <div
      className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  </div>
);

const PlanCard = ({
  title, price, features, highlight = false, onSelect
}: {
  title: string; price: number; features: string[]; highlight?: boolean; onSelect: () => void;
}) => (
  <div className={`rounded-2xl p-4 border-2 ${highlight ? 'border-amber-400 bg-amber-50' : 'border-gray-200'}`}>
    <h3 className="font-bold text-lg mb-1">{title}</h3>
    <p className="text-2xl font-bold text-amber-600 mb-4">{price}<span className="text-sm text-gray-500">/mois 🪙</span></p>
    <ul className="space-y-2 mb-4">
      {features.map((f, i) => (
        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
          <span className="text-green-500 mt-0.5">✓</span> {f}
        </li>
      ))}
    </ul>
    <button
      onClick={onSelect}
      className={`w-full py-2 rounded-xl font-bold text-sm transition-colors ${
        highlight
          ? 'bg-amber-500 hover:bg-amber-600 text-white'
          : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
      }`}
    >
      Choisir {title}
    </button>
  </div>
);
