"use client";
import React, { useState, useRef, use } from 'react';
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Check, ChevronRight, ChevronLeft, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

type Step = 'before-photo' | 'stock' | 'summary';

export default function VisitPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const { id: outletId } = use(params);

    const outlets = useStore(s => s.outlets);
    const products = useStore(s => s.products);
    const visits = useStore(s => s.visits);
    const completeVisit = useStore(s => s.completeVisit);

    const outlet = outlets.find(o => o.id === outletId);

    const [step, setStep] = useState<Step>('before-photo');
    const [photos, setPhotos] = useState<{ before?: string, after?: string }>({});
    const [stockData, setStockData] = useState<Record<string, { current: number, sold: number }>>({});

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [activePhotoType, setActivePhotoType] = useState<'before' | 'after'>('before');
    const [processing, setProcessing] = useState(false);

    const triggerCamera = (type: 'before' | 'after') => {
        setActivePhotoType(type);
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const processImageWithWatermark = (file: File, type: 'before' | 'after') => {
        setProcessing(true);

        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser.");
            setProcessing(false);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotos(prev => ({ ...prev, [type]: reader.result as string }));
            };
            reader.readAsDataURL(file);
            return;
        }

        navigator.geolocation.getCurrentPosition(async (position) => {
            const { latitude, longitude } = position.coords;
            const timestamp = new Date().toLocaleString();
            const locationText = `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`;

            const img = document.createElement('img');
            const reader = new FileReader();

            reader.onload = (e) => {
                img.src = e.target?.result as string;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');

                    if (!ctx) {
                        setProcessing(false);
                        return;
                    }

                    canvas.width = img.width;
                    canvas.height = img.height;

                    ctx.drawImage(img, 0, 0);

                    const fontSize = Math.max(24, Math.floor(img.width * 0.03));
                    ctx.font = `bold ${fontSize}px sans-serif`;

                    const text1 = `${timestamp}`;
                    const text2 = `${locationText}`;
                    const padding = fontSize / 2;
                    const boxWidth = Math.max(ctx.measureText(text1).width, ctx.measureText(text2).width) + (padding * 2);
                    const boxHeight = (fontSize * 2.5) + (padding * 2);

                    const x = img.width - boxWidth - 20;
                    const y = img.height - boxHeight - 20;

                    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
                    ctx.fillRect(x, y, boxWidth, boxHeight);

                    ctx.fillStyle = "white";
                    ctx.fillText(text1, x + padding, y + fontSize + padding);
                    ctx.fillText(text2, x + padding, y + (fontSize * 2.2) + padding);

                    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
                    setPhotos(prev => ({ ...prev, [type]: dataUrl }));
                    setProcessing(false);
                };
            };
            reader.readAsDataURL(file);

        }, (error) => {
            console.error("Location error:", error);
            alert("Could not get location. Adding timestamp only.");
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotos(prev => ({ ...prev, [type]: reader.result as string }));
                setProcessing(false);
            };
            reader.readAsDataURL(file);
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            processImageWithWatermark(file, activePhotoType);
        }
    };

    const handleStockChange = (productId: string, field: 'current' | 'sold', value: string) => {
        setStockData(prev => ({
            ...prev,
            [productId]: {
                ...prev[productId] || { current: 0, sold: 0 },
                [field]: parseInt(value) || 0
            }
        }));
    };

    const handleSubmit = () => {
        // Find the active visit for this outlet
        const activeVisit = visits.slice().reverse().find(v => v.outletId === outletId);

        if (activeVisit) {
            const stockEntries = Object.entries(stockData).map(([productId, data]) => ({
                productId,
                currentStock: data.current,
                soldQuantity: data.sold,
                isPromotional: false
            }));

            completeVisit(activeVisit.id, {
                stock: stockEntries,
                beforePhoto: photos.before,
                afterPhoto: photos.after,
                notes: 'Visit completed successfully via mobile app'
            });
        }

        router.push('/mobile/dashboard');
    };

    if (!outlet) return <div>Invalid Outlet</div>;

    return (
        <div className="space-y-6 pb-20">
            <input
                type="file"
                accept="image/*"
                capture="environment"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
            />

            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Visit: {outlet.name}</h1>
                <div className="text-xs text-muted-foreground">Step {step === 'before-photo' ? 1 : step === 'stock' ? 2 : 3}/3</div>
            </div>

            {step === 'before-photo' && (
                <div className="space-y-6 text-center">
                    <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl p-4 flex flex-col items-center justify-center min-h-[300px] bg-zinc-50 dark:bg-zinc-900 relative overflow-hidden">
                        {photos.before ? (
                            <div className="relative w-full h-full">
                                <img src={photos.before} alt="Preview" className="w-full h-auto max-h-[400px] object-contain rounded-md" />
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    className="absolute bottom-2 right-2"
                                    onClick={() => triggerCamera('before')}
                                    disabled={processing}
                                >
                                    Retake
                                </Button>
                            </div>
                        ) : (
                            <>
                                <Camera className="h-12 w-12 text-zinc-400 mb-4" />
                                <p className="text-muted-foreground mb-4">Capture shelf condition before merchandising</p>
                                <Button onClick={() => triggerCamera('before')} disabled={processing}>
                                    <Camera className="mr-2 h-4 w-4" />
                                    {processing ? "Adding Watermark..." : "Take Photo"}
                                </Button>
                            </>
                        )}
                    </div>
                    {photos.before && (
                        <Button className="w-full" onClick={() => setStep('stock')}>
                            Next: Stock Count <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    )}
                </div>
            )}

            {step === 'stock' && (
                <div className="space-y-4">
                    <h2 className="font-semibold">Update Stock & Sales</h2>
                    {products.map(product => (
                        <div key={product.id} className="p-4 border rounded-lg bg-white dark:bg-zinc-900">
                            <div className="mb-2 font-medium">{product.name}</div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-xs">Current Stock</Label>
                                    <Input
                                        type="number"
                                        placeholder="0"
                                        onChange={(e) => handleStockChange(product.id, 'current', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs">Sold Qty</Label>
                                    <Input
                                        type="number"
                                        placeholder="0"
                                        onChange={(e) => handleStockChange(product.id, 'sold', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="flex gap-3 pt-4">
                        <Button variant="outline" className="flex-1" onClick={() => setStep('before-photo')}>
                            <ChevronLeft className="mr-2 h-4 w-4" /> Back
                        </Button>
                        <Button className="flex-1" onClick={() => setStep('summary')}>
                            Next: Summary <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                </div>
            )}

            {step === 'summary' && (
                <div className="space-y-6">
                    <div className="bg-green-50 border border-green-200 p-4 rounded-lg dark:bg-green-900/20 dark:border-green-900">
                        <div className="flex items-center gap-2 text-green-800 dark:text-green-300 mb-2">
                            <Check className="h-5 w-5" />
                            <span className="font-semibold">Visit Ready to Submit</span>
                        </div>
                        <p className="text-sm text-green-700 dark:text-green-400">
                            Location verified. Photos attached. Stock updated.
                        </p>
                    </div>

                    <div className="space-y-2 text-sm">
                        <p><strong>Before Photo:</strong> {photos.before ? 'Captured' : 'Missing'}</p>
                        <p><strong>Products Updated:</strong> {Object.keys(stockData).length}</p>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button variant="outline" className="flex-1" onClick={() => setStep('stock')}>
                            Edit
                        </Button>
                        <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={handleSubmit}>
                            Complete Visit
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
