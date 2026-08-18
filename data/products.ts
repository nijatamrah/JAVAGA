// Məhsul siyahısı.
// Yeni məhsul əlavə etmək üçün aşağıdakı array-ə yeni obyekt əlavə et.
// `image` — kartda görünən əsas şəkil.
// `images` — detal səhifəsindəki qalereya (4-5 şəkil ola bilər).
// Hər ikisi boş qalsa, rəngli "swatch" placeholder göstərilir.
// Şəkilləri /public/products/ qovluğuna qoy, yolu "/products/fayl-adi.jpg" kimi yaz.

export type Product = {
  id: string;
  name: string;
  description: string;
  price?: string; // məs: "45 AZN" — boş buraxıla bilər
  image?: string; // kart üçün əsas şəkil
  images?: string[]; // detal səhifəsi qalereyası
  swatchFrom: string; // placeholder qradient başlanğıc rəngi (hex)
  swatchTo: string; // placeholder qradient bitiş rəngi (hex)
};

export const products: Product[] = [
  {
    id: "cuzdan-01",
    name: "Klassik Bifold",
    description: "Əl tikişi, tam dabbağlanmış dəri, gündəlik istifadə üçün.",
    image: "/products/klassik-bifold.jpeg",
    images: ["/products/klassik-bifold.jpeg"],
    swatchFrom: "#8A5A34",
    swatchTo: "#5C3A1E",
  },
  {
    id: "cuzdan-02",
    name: "Snap Kart Bloku",
    description: "Kompakt kart və nağd pul saxlayıcısı, metal cəftə ilə.",
    swatchFrom: "#26332B",
    swatchTo: "#141C17",
  },
  {
    id: "cuzdan-03",
    name: "Exotic Toxa",
    description: "Piton naxışlı dəri, məhdud say, fərdi sifariş üçün.",
    swatchFrom: "#1E2A44",
    swatchTo: "#0F1626",
  },
];