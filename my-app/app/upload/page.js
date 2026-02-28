"use client";

import { useState } from 'react';
import { Upload as UploadIcon, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function UploadPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
            window.scrollTo(0, 0);
        }, 1000);
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center px-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center space-y-6 animate-in zoom-in duration-300">
                    <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <CheckCircle size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Submission Received!</h2>
                    <p className="text-muted">
                        Thank you for creating a new place. Your submission has been sent for admin approval.
                    </p>
                    <Button onClick={() => setSubmitted(false)} variant="primary" className="w-full">
                        Submit Another Place
                    </Button>
                    <a href="/" className="block text-primary hover:underline text-sm">
                        Return to Home
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-foreground mb-4">Submit a Tourist Place</h1>
                    <p className="text-muted text-lg">
                        Know a hidden gem? Share it with the world.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg border border-border overflow-hidden">
                    <div className="bg-primary/5 p-4 border-b border-border text-center text-sm text-primary font-medium">
                        * All submissions will be reviewed by admin before publishing
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">Place Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Hidden Waterfall"
                                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-muted/50"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Coorg, Karnataka"
                                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-muted/50"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                                <select className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-white text-foreground">
                                    <option value="">Select Category</option>
                                    <option value="beach">Beach</option>
                                    <option value="mountain">Mountain</option>
                                    <option value="historical">Historical</option>
                                    <option value="nature">Nature</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                                <textarea
                                    required
                                    rows={4}
                                    placeholder="Tell us what makes this place special..."
                                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-muted/50 resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">Upload Image</label>
                                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer bg-gray-50/50">
                                    <UploadIcon className="mx-auto h-10 w-10 text-muted mb-3" />
                                    <p className="text-sm text-muted">Click to upload or drag and drop</p>
                                    <p className="text-xs text-muted/70 mt-1">SVG, PNG, JPG or GIF (max. 3MB)</p>
                                </div>
                            </div>
                        </div>

                        <Button type="submit" variant="success" size="lg" className="w-full font-bold">
                            Submit for Approval
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
