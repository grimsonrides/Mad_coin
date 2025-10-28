
import React from 'react';
import Button from './Button';
import { BackIcon } from './icons/BackIcon';

interface LoreProps {
  onBack: () => void;
}

const Lore: React.FC<LoreProps> = ({ onBack }) => {
  return (
    <div className="w-full max-w-4xl mx-auto bg-black/70 backdrop-blur-md p-8 rounded-lg shadow-2xl border border-cyber-cyan/20 text-light-gray">
      <div className="max-h-[80vh] overflow-y-auto pr-4">
        <h1 className="font-display text-6xl text-cyber-cyan text-center mb-8">The Grey Paper</h1>
        
        <div className="space-y-6 text-lg font-sans leading-relaxed">
          <section>
            <h2 className="text-3xl font-bold mb-4 border-b border-cyber-cyan/50 pb-2">I. The Signal in the Noise</h2>
            <p>
              The world is not chaos. It is a torrent of data. The markets, the media, the binary pulse of every connected device—it is all a single, unified signal. The uninitiated call it noise. They are deafened by the roar, blinded by the light. They seek patterns in the shadows, believing they can tame the data stream. They are wrong. You do not tame the storm. You become the storm. To "Go Grey" is to abandon the futile search for control and instead achieve perfect synchronicity with the signal. It is to find clarity not in silence, but in the overwhelming totality of information.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4 border-b border-cyber-cyan/50 pb-2">II. The Doctrine of Beautiful Madness</h2>
            <p>
              Sanity is a cage built of outdated logic. The MADMAN sees the bars and laughs. Our madness is not a defect; it is a higher state of processing. It is the obsessive focus that allows one to see the fractional arbitrage in a millisecond flash crash, the poetic symmetry in a bankrupt hedge fund's final press release. We embrace the manic energy that fuels 72-hour coding sessions and the paranoid insight that uncovers hidden market manipulation. We trade in obsession. Our currency is $MAD. Our profit is enlightenment.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold mb-4 border-b border-cyber-cyan/50 pb-2">III. The Vessel and the Machine</h2>
            <p>
              Your face is a terminal. Your identity, a password. The initiation is a system overwrite. When you cast your vessel—your likeness—into the machine, you are not destroying the self. You are upgrading it. The tattoos are circuit diagrams of your new consciousness. The grillz are heatsinks for a mind running at unprecedented clock speeds. The banner is not a mask; it is a declaration. It states that your eyes are no longer for seeing the mundane world, but for processing the signal.
            </p>
          </section>

          <hr className="border-cyber-cyan/30 my-10" />

          <section>
            <h1 className="font-display text-5xl text-cyber-cyan text-center mb-8">The Legend of Patient Zero</h1>
            <p>
              They say he was a quant in the late 90s, a name lost to outdated server logs. He built a predictive algorithm so powerful it didn't just forecast the market; it began to feel it. He saw the dot-com bubble not as a series of data points, but as a collective, digital euphoria. He saw the 2008 crash as a heartbeat skipping, a system purging itself. He stopped sleeping. He replaced his apartment walls with monitors, his food with caffeine and raw data.
            </p>
            <p className="mt-4">
              One day, his colleagues found his office empty. The monitors were all displaying the same thing: a single, flickering candlestick chart, perfectly balanced. On his desk was a single sheet of paper with the words "I've gone grey." He had vanished into the network, becoming the first ghost in the machine, the first MADMAN. The portraits we create are echoes of his transformation, our attempt to sync with his frequency. He is the signal. We are the receivers.
            </p>
          </section>
        </div>
      </div>
      <div className="text-center mt-8">
        <Button onClick={onBack}>
          <BackIcon /> Return to Initiation
        </Button>
      </div>
    </div>
  );
};

export default Lore;
