import { Mic } from "lucide-react";
import { useState } from "react";
import React from "react";
import { Input } from "./components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

export default function App() {
  const [pincode, setPincode] = useState("");

  // Add Google Fonts for Devanagari support
  React.useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600&family=Noto+Sans:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const handleVoiceInput = () => {
    // Voice input functionality would be implemented here
    console.log("Voice input activated");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Header Section */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center mb-6">
            <h1 className="text-green-800 mb-2 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">
              फसल विवरण
            </h1>
            <p className="text-green-600 max-w-2xl mx-auto font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">
              अपने स्थान और मिट्टी की स्थिति के आधार पर व्यक्तिगत फसल सिफारिशें प्राप्त करें
            </p>
          </div>

          {/* Main Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Input
                type="text"
                placeholder="अपना पिनकोड दर्ज करें"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full px-6 py-4 pr-14 rounded-2xl border-2 border-green-200 bg-white shadow-lg focus:border-green-400 focus:ring-2 focus:ring-green-100 transition-all duration-200 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]"
              />
              <button
                onClick={handleVoiceInput}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                aria-label="Voice input"
              >
                <Mic className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Best Recommended Crop */}
          <Card className="shadow-lg border-green-100 bg-white/90 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-green-800 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Best Recommended Crop
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6 items-center min-h-[200px]">
                <div className="space-y-4">
                  <div className="text-green-600 text-center py-8 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">
                    फसल की सिफारिश यहाँ दिखाई जाएगी
                  </div>
                </div>
                <div className="relative bg-gray-100 rounded-xl h-64 flex items-center justify-center">
                  <span className="text-gray-400 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">
                    फसल की छवि यहाँ होगी
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alternative Recommended Crop */}
          <Card className="shadow-md border-green-100 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-green-800 flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                Alternative Recommended Crop
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6 items-center min-h-[180px]">
                <div className="space-y-4">
                  <div className="text-green-600 text-center py-8 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">
                    वैकल्पिक फसल की सिफारिश यहाँ दिखाई जाएगी
                  </div>
                </div>
                <div className="relative bg-gray-100 rounded-xl h-56 flex items-center justify-center">
                  <span className="text-gray-400 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">
                    फसल की छवि यहाँ होगी
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Info Section */}
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-4 text-center">
                <div className="w-8 h-8 bg-green-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <h4 className="text-green-800 mb-1 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">मिट्टी विश्लेषण</h4>
                <p className="text-green-600 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">विस्तृत मिट्टी की सिफारिशें प्राप्त करें</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-4 text-center">
                <div className="w-8 h-8 bg-green-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <h4 className="text-green-800 mb-1 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">मौसम पूर्वानुमान</h4>
                <p className="text-green-600 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">7-दिन का कृषि मौसम</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardContent className="p-4 text-center">
                <div className="w-8 h-8 bg-green-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
                <h4 className="text-green-800 mb-1 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">बाजार भाव</h4>
                <p className="text-green-600 font-['Noto_Sans_Devanagari',_'Noto_Sans',_sans-serif]">लाइव कमोडिटी दरें</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}