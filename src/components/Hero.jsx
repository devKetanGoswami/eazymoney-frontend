import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <div id="home" className="hero-section animate-fade-in">
            <div className="hero-badge">
                <span className="badge-dot"></span>
                <span>The Future of Personal Finance</span>
            </div>

            <h1 className="main-headline">
                <span className="text-gradient">Master Your Wealth.</span>
                <br />
                <span>Architect Your Future.</span>
            </h1>

            <p className="sub-headline">
                Experience the next generation of personal finance. Unify your accounts, track spending with AI, and accelerate your path to financial freedom.
            </p>

            <div className="hero-cta-group">
                <button className="cta-button primary-glow">
                    Start free now
                    <div className="arrow-icon">
                        <ArrowRight size={16} strokeWidth={2.5} />
                    </div>
                </button>
                <button className="cta-button secondary-outline">
                    View Demo
                </button>
            </div>
        </div>
    );
};

export default Hero;
