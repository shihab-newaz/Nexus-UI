import React from 'react';
import { Button } from '@/components/Button';
import { Code, Layers, Zap, MousePointer2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ButtonPage() {
    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* HERO SECTION */}
            <div className="relative overflow-hidden rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-12 backdrop-blur-xl">
                <div className="absolute top-0 right-0 p-12 opacity-20">
                    <Zap className="h-64 w-64 text-cyan-400" />
                </div>
                <div className="relative z-10 space-y-4">
                    <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 font-display tracking-wide">
                        Cyberpunk Button
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl font-light">
                        A multi-layered 3D component with holographic shimmer, haptic feedback simulation, and state-aware interactions.
                    </p>
                </div>
            </div>

            {/* VARIANT GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* PRIMARY */}
                <Card title="Primary Core" icon={<Layers className="text-cyan-400" />}>
                    <div className="flex flex-col gap-6 items-center py-8">
                        <Button variant="primary" color="cyan" glowIntensity="strong">
                            <Button.Label>INITIATE</Button.Label>
                        </Button>
                        <Button variant="primary" color="pink" glowIntensity="subtle">
                            <Button.Label>ABORT</Button.Label>
                        </Button>
                    </div>
                </Card>

                {/* STATES */}
                <Card title="Interactive States" icon={<MousePointer2 className="text-purple-400" />}>
                    <div className="flex flex-col gap-6 items-center py-8">
                        <Button isLoading variant="secondary">
                            <Button.Label>CONNECTING</Button.Label>
                        </Button>
                        <Button isSuccess variant="secondary">
                            <Button.Label>UPLOADED</Button.Label>
                        </Button>
                        <Button isError variant="secondary">
                            <Button.Label>FAILED</Button.Label>
                        </Button>
                    </div>
                </Card>

                {/* SIZES & GHOST */}
                <Card title="Dimensions & Variants" icon={<Code className="text-emerald-400" />}>
                    <div className="flex flex-col gap-6 items-center py-8">
                        <Button size="sm" variant="ghost">
                            <Button.Label>MINIMAL</Button.Label>
                        </Button>
                        <Button size="lg" color="emerald">
                            <Button.Label>MAXIMUM</Button.Label>
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    );
}

function Card({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) {
    return (
        <div className="group relative rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-1 backdrop-blur-md transition-all hover:bg-[rgba(255,255,255,0.08)]">
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

            <div className="rounded-xl bg-[#0d1117]/40 p-6 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                        {icon}
                    </div>
                    <h3 className="text-lg font-medium tracking-wide text-slate-200 font-display">{title}</h3>
                </div>
                <div className="flex-1 flex items-center justify-center rounded-lg bg-[url('/grid.svg')] bg-center bg-[length:24px_24px] border border-white/5 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0d1117]/80" />
                    <div className="relative z-10 w-full px-4">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}
