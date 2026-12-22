import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import SearchBar from './SearchBar';
import styles from './Hero.module.css';

const browsers = [
    ['Chrome', 'https://chromewebstore.google.com/detail/ehaocblggffmileeoeoiafpfjegonhjj'],
    ['Edge', 'https://microsoftedge.microsoft.com/addons/detail/codelens-extension-sourc/dmgopgfalpffbbkfnjmmaophkkedaclg'],
];

function Waves() {
    return (
        <svg aria-hidden="true" className={styles.waves} viewBox="0 0 1440 560" preserveAspectRatio="none" fill="none">
            <defs>
                <linearGradient id="wave">
                    <stop stopColor="#348aff" />
                    <stop offset=".34" stopColor="#668aff" stopOpacity=".14" />
                    <stop offset=".5" stopColor="#609aff" stopOpacity=".06" />
                    <stop offset=".7" stopColor="#627aff" stopOpacity=".21" />
                    <stop offset="1" stopColor="#226bff" />
                </linearGradient>
            </defs>
            <g stroke="url(#wave)" strokeWidth=".85" opacity=".54">
                {Array.from({ length: 48 }, (_, i) => (
                    <path key={i} d={`M-20 ${170+i*5} C200 ${190+i*6} 184 ${560-i*6} 550 ${476-i*.6} S1000 ${540-i*5} 1180 ${380+i*1.5} S1370 ${158+i*5} 1470 ${150+i*4}`} />
                ))}
            </g>
        </svg>
    );
}

export default function Hero() {
    return (
        <>
            <section className={styles.hero}>
                <Waves />
                <div className="relative mx-auto max-w-5xl">
                    <h1>Inspect any <span>extension.</span></h1>
                    <p>Explore permissions, uncover security risks, and read the source code<br className="hidden sm:block" /> of Chrome, Edge, and Firefox extensions.</p>
                    <SearchBar />
                </div>
            </section>
            <section className={styles.install}>
                <h2>Get the CodeLens extension</h2>
                <p>Inspect extensions directly from their store pages.</p>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {browsers.map(([name, url]) => (
                        <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                            <Image src={`/${name.toLowerCase()}.svg`} width={40} height={40} alt="" />
                            <span><small>Available for</small>{name === 'Chrome' ? 'Google Chrome' : 'Microsoft Edge'}</span>
                            <ArrowUpRight size={19} />
                        </a>
                    ))}
                </div>
            </section>
        </>
    );
}
