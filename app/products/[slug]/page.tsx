import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, Download, Package, Truck, CreditCard, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { StructuredData } from "@/components/seo/structured-data";
import type { Product, BreadcrumbList } from "@/types/structured-data";

const productData: Record<string, any> = {
  "svr-3l": {
    name: "Natural Rubber SVR 3L",
    shortName: "SVR 3L (TSR 3L)",
    fullName: "High Quality Cheap Price Natural Rubber SVR 3L (TSR 3L) made in Vietnam",
    image: "/premium-yellow-natural-rubber-blocks-svr-3l-stacke.jpg",
    category: "NATURAL RUBBER",
    definition: {
      title: "DEFINITIONS NATURAL RUBBER SVR 3L",
      content:
        "SVR 3L (equivalent to TSR 3L technical rubber) is a high-quality, granulated natural rubber that is popular in primary rubber and manufactured by many factories in Vietnam. The source of raw materials for the production of natural rubber SVR 3L is latex. Raw latex is divided into two main sources: orchards owned by state-owned companies and latex purchased from smallholders, big farmers and traders.",
    },
    application: {
      title: "APPLICATION",
      content:
        "In order to meet the product standard L or 3L, it must satisfy important characteristics such as Po, color (Lovibond), content of dirt, retention which are specified in TCVN 3769:2016. With high PO parameter characteristics (PO > 35), SVR 3L natural rubber products are applied to products that require high elasticity as well as high abrasion resistance.",
      useCases: [
        "Car tires and automotive parts",
        "Belts and power cables",
        "Bicycle inner tubes",
        "Washers and rubber gaskets",
        "High-end footwear",
        "Medical equipment",
        "Technical adhesives",
        "Electronics industry components",
      ],
    },
    highlights: ["Light color", "High elasticity and stretch", "Good temperature aging resistance", "High purity"],
    technicalSpecs: [
      { parameter: "Contaminant content retained on 45μm sieve", unit: "% m/m", limit: "0.03 Max" },
      { parameter: "Ash content", unit: "% m/m", limit: "0.50 Max" },
      { parameter: "Nitrogen content", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "Volatile matter content", unit: "% m/m", limit: "0.80 Max" },
      { parameter: "End ductility (Po)", unit: "Index", limit: "35 Min" },
      { parameter: "Plasticity retention index (PRI)", unit: "Index", limit: "60 Min" },
      { parameter: "Lovibond color index", unit: "Single", limit: "6 Max" },
      { parameter: "Viscosity Mooney ML (1′+4′) 100°C", unit: "-", limit: "-" },
    ],
    production: {
      title: "SVR 3L RUBBER PRODUCTION PROCESS OF NAM ĐẠT COMPANY",
      content:
        "SVR 3L is produced entirely from latex from orchards according to Vietnamese standards (TCVN: 3769). Latex is preserved with ammonia or sodium sulfite. The rubber is then coagulated with formic acid, followed by shredding by passing through a rolling mill, washing system and shredder. After the nuggets are dried, they will be compressed into blocks and packed in polyethylene bags. Standard SVR 3L rubber is light colored rubber with low dirt content and no odor. Natural Rubber SVR 3L (TSR 3L) must be circulated in a covered warehouse, dry and cool, and protected from direct sunlight, rain, dirt, insects and other insects, and impact strong during storage, transportation and loading and unloading.",
    },
    specifications: {
      placeOfOrigin: "Made in Vietnam, Natural Rubber, TCVN",
      weight: "33.33 kg/bale",
      dimensions: {
        length: "670 mm ± 20mm",
        width: "330 mm ± 20mm",
        height: "330 mm ± 20mm",
      },
      packaging: "Wooden Pallets; Shrinkwrapped packing; Loose bales packing",
      payment: "L/C, D/A, D/P, T/T, Western Union, Others payments",
      delivery: "FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: "Minimum order: 20 tons",
    },
  },
  "svr-10": {
    name: "Natural Rubber SVR 10",
    shortName: "SVR 10 (TSR 10)",
    fullName: "High Quality Cheap Price Natural Rubber SVR 10 (TSR 10) made in Vietnam",
    image: "/industrial-natural-rubber-blocks-svr-10-manufactur.jpg",
    category: "NATURAL RUBBER",
    definition: {
      title: "DEFINITIONS SVR 10 (TSR 10)",
      content:
        "SVR 10 (TSR 10) is a technical rubber in the form of nuggets, produced from coagulated and mixed latex, so the nature of rubber is hard. But when using this rubber mixed with RSS, CV50 and Latex will produce very good products, especially meeting the basic requirements of tire technology. Raw materials for processing this type of rubber are secondary latex (latex, cup latex, cord latex) they are mixed together in an appropriate ratio to create quality products. The different nature of the raw materials used to make this rubber necessitates a stricter quality control than the latex grades (SVR L, CV) and elaborate blends.",
    },
    application: {
      title: "SVR 10 RUBBER APPLICATION (TSR 10)",
      content:
        "SVR 10 (TSR 10) is a rubber produced from coagulated latex, mixed latex and undergoes a maturation process, so the nature of rubber is hard. Therefore, in tire technology, this rubber is mixed with low-grade RSS and CV50 to produce high-quality finished products.",
      useCases: ["Tire industry", "Transport shock absorbers", "Railway rubber components", "General purpose (GP) products", "Conveyor belts", "Industrial hoses"],
    },
    highlights: ["Light color", "High level of purity", "High elasticity and elongation", "Good aging resistance"],
    technicalSpecs: [
      { parameter: "Contaminant content retained on 45μm sieve", unit: "% m/m", limit: "0.08 Max" },
      { parameter: "Ash content", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "Nitrogen content", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "Volatile matter content", unit: "% m/m", limit: "0.80 Max" },
      { parameter: "End ductility (Po)", unit: "Index", limit: "30 Min" },
      { parameter: "Plasticity retention index (PRI)", unit: "Index", limit: "50 Min" },
      { parameter: "Lovibond color index", unit: "Single", limit: "-" },
      { parameter: "Viscosity Mooney ML (1′+4′) 100°C", unit: "-", limit: "-" },
    ],
    production: {
      title: "SVR 10 RUBBER PRODUCTION PROCESS OF NAM DAT COMPANY",
      content:
        "SVR 10 is produced entirely from latex from orchards according to Vietnamese standards (TCVN: 3769). Latex is preserved with ammonia or sodium sulfite. The rubber is then coagulated with formic acid, followed by shredding by passing through a rolling mill, washing system and shredder. After the nuggets are dried, they will be compressed into blocks and packed in polyethylene bags. Standard SVR 10 rubber is light colored rubber with low dirt content and no odor. Natural Rubber SVR 10 (TSR 10) must be circulated in a covered warehouse, dry and cool, and protected from direct sunlight, rain, dirt, insects and other insects, and impact strong during storage, transportation and loading and unloading.",
    },
    specifications: {
      placeOfOrigin: "Made in Vietnam, Natural Rubber, TCVN",
      weight: "33.33 kg/bale",
      dimensions: {
        length: "670 mm ± 20mm",
        width: "330 mm ± 20mm",
        height: "330 mm ± 20mm",
      },
      packaging: "Wooden Pallets; Shrinkwrapped packing; Loose bales packing",
      payment: "L/C, D/A, D/P, T/T, Western Union, Others payments",
      delivery: "FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: "Minimum order: 20 tons",
    },
  },
  "svr-20": {
    name: "Natural Rubber SVR 20",
    shortName: "SVR 20 (TSR 20)",
    fullName: "High Quality Cheap Price Natural Rubber SVR 20 (TSR 20) made in Vietnam",
    image: "/heavy-duty-natural-rubber-blocks-svr-20-packaging.jpg",
    category: "NATURAL RUBBER",
    definition: {
      title: "DEFINITIONS SVR 20 (TSR 20)",
      content:
        "SVR 20 (TSR 20) is a kind of technical rubber in the form of nuggets, produced from coagulated and mixed latex, so the nature of rubber is hard. But when using this rubber mixed with RSS, CV50 and Latex will produce very good products, especially meeting the basic requirements of tire technology. Raw materials for processing this type of rubber are secondary latex (latex, cup latex, cord latex) they are mixed together in an appropriate ratio to create quality products.",
    },
    application: {
      title: "SVR 20 RUBBER APPLICATION (TSR 20)",
      content:
        "SVR 20 (TSR 20) is a rubber produced from coagulated and mixed latex and undergoes a maturation process, so the nature of rubber is hard. Therefore, in tire technology, this rubber is mixed with low-grade RSS and CV50 to produce high-quality finished products.",
      useCases: ["Tire industry", "Heavy truck tires", "Transport shock absorbers", "Engine mounts", "Railway rubber", "Anti-vibration pads", "Solid tires"],
    },
    highlights: ["Light color", "High level of purity", "High elasticity and elongation", "Good aging resistance"],
    technicalSpecs: [
      { parameter: "Contaminant content retained on 45μm sieve", unit: "% m/m", limit: "0.16 Max" },
      { parameter: "Ash content", unit: "% m/m", limit: "0.80 Max" },
      { parameter: "Nitrogen content", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "Volatile matter content", unit: "% m/m", limit: "0.80 Max" },
      { parameter: "End ductility (Po)", unit: "Index", limit: "30 Min" },
      { parameter: "Plasticity retention index (PRI)", unit: "Index", limit: "40 Min" },
      { parameter: "Lovibond color index", unit: "Single", limit: "-" },
      { parameter: "Viscosity Mooney ML (1′+4′) 100°C", unit: "-", limit: "-" },
    ],
    production: {
      title: "SVR 20 RUBBER PRODUCTION PROCESS OF NAM DAT COMPANY",
      content:
        "SVR 20 is produced entirely from garden latex according to Vietnamese standards (TCVN: 3769). Latex is preserved with ammonia or sodium sulfite. The rubber is then coagulated with formic acid, followed by shredding by passing through a rolling mill, washing system and shredder. After the nuggets are dried, they will be compressed into blocks and packed in polyethylene bags. Standard SVR 20 rubber is light colored rubber with low dirt content and no odor. Natural Rubber SVR 20 (TSR 20) must be circulated in a sheltered, dry and cool warehouse, and protected from direct sunlight, rain, dirt, vermin and other insects, and impact strong during storage, transportation and loading and unloading.",
    },
    specifications: {
      placeOfOrigin: "Made in Vietnam, Natural Rubber, TCVN",
      weight: "33.333 KGS/block",
      dimensions: {
        length: "670mm",
        width: "330mm",
        height: "170mm",
      },
      packaging: "Wooden Pallets, Loose bales, Shrinkwrap Pallets",
      payment: "L/C, DP, DA, TT, TT Prepayment",
      delivery: "NAM DAT warehouse, FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: 'min 1 cont 20"/order in 1 shipment',
    },
  },
  "svr-cv-50": {
    name: "Natural Rubber SVR CV 50",
    shortName: "SVR CV 50",
    fullName: "High Quality Cheap Price Natural Rubber SVR CV 50 (TSR CV) made in Vietnam",
    image: "/constant-viscosity-natural-rubber-cv-50-blocks.jpg",
    category: "NATURAL RUBBER",
    definition: {
      title: "DEFINITIONS of SVR CV60, CV50",
      content:
        "Technical Natural Rubber SVR CV is a rubber product line with stable viscosity. Two types of SVR CV rubber mainly include SVR CV50 and SVR CV60. The rubber tree variety and the year of planting have a great impact on the quality of the product. In the developed rubber producing countries, in the production process, people are always equipped with main measuring and testing equipment. The control of the production process by measuring instruments for timely correction is very important to give the manufacturer the means to achieve production goals by testing.",
    },
    application: {
      title: "APPLICATIONS OF SVR CV RUBBER",
      content:
        "Because CV (constant viscosity) rubber has the characteristic property of constant viscosity and flexibility, it is preferred by manufacturers. Flexibility is very convenient in the rolling process (such as low energy, synthesis, etc.) The combination of substances in a good mixture, high adhesion will create a good and uniform product.",
      useCases: ["Elastic bands", "Industrial glue", "Tire sidewalls", "Table tennis rackets", "Precision molding applications", "Specialty rubber products"],
    },
    highlights: ["Stable viscosity", "High flexibility", "Excellent adhesion", "Consistent processing properties"],
    technicalSpecs: [
      { parameter: "Contaminant content retained on 45μm sieve", unit: "% m/m", limit: "0.02 Max" },
      { parameter: "Ash content", unit: "% m/m", limit: "0.40 Max" },
      { parameter: "Nitrogen content", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "Volatile matter content", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "End ductility (Po)", unit: "Index", limit: "-" },
      { parameter: "Plasticity retention index (PRI)", unit: "Index", limit: "60 Min" },
      { parameter: "Lovibond color index", unit: "Single", limit: "-" },
      { parameter: "Viscosity Mooney ML (1′+4′) 100°C", unit: "Index", limit: "50 ± 5" },
    ],
    production: {
      title: "PRODUCTION PROCESS OF RUBBER SVR CV OF NAM DAT COMPANY",
      content: "Depending on the specific requirements of each customer, SVR CV rubber products will be mixed to meet the requirements of the customer.",
    },
    specifications: {
      placeOfOrigin: "Made in Vietnam, Natural Rubber, TCVN",
      weight: "33.333 KGS/block",
      dimensions: {
        length: "670mm",
        width: "330mm",
        height: "170mm",
      },
      packaging: "Wooden Pallets, Loose bales, Shrinkwrap Pallets",
      payment: "L/C, DP, DA, TT, TT Prepayment",
      delivery: "NAM DAT warehouse, FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: 'min 1 cont 20"/order in 1 shipment',
    },
  },
  "svr-cv-60": {
    name: "Natural Rubber SVR CV 60",
    shortName: "SVR CV 60",
    fullName: "High Quality Cheap Price Natural Rubber SVR CV 60 (TSR CV) made in Vietnam",
    image: "/constant-viscosity-natural-rubber-cv-60-manufactur.jpg",
    category: "NATURAL RUBBER",
    definition: {
      title: "DEFINITIONS of SVR CV60, CV50",
      content:
        "Technical Natural Rubber SVR CV is a rubber product line with stable viscosity. Two types of SVR CV rubber mainly include SVR CV50 and SVR CV60. The rubber tree variety and the year of planting have a great impact on the quality of the product. In the developed rubber producing countries, in the production process, people are always equipped with main measuring and testing equipment. The control of the production process by measuring instruments for timely correction is very important to give the manufacturer the means to achieve production goals by testing.",
    },
    application: {
      title: "APPLICATIONS OF SVR CV RUBBER",
      content:
        "Because CV (constant viscosity) rubber has the characteristic property of constant viscosity and flexibility, it is preferred by manufacturers. Flexibility is very convenient in the rolling process (such as low energy, synthesis, etc.) The combination of substances in a good mixture, high adhesion will create a good and uniform product.",
      useCases: ["Elastic bands", "Industrial glue", "Tire sidewalls", "Table tennis rackets", "Precision molding applications", "Specialty rubber products"],
    },
    highlights: ["Stable viscosity", "High flexibility", "Excellent adhesion", "Consistent processing properties"],
    technicalSpecs: [
      { parameter: "Contaminant content retained on 45μm sieve", unit: "% m/m", limit: "0.02 Max" },
      { parameter: "Ash content", unit: "% m/m", limit: "0.40 Max" },
      { parameter: "Nitrogen content", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "Volatile matter content", unit: "% m/m", limit: "0.60 Max" },
      { parameter: "End ductility (Po)", unit: "Index", limit: "-" },
      { parameter: "Plasticity retention index (PRI)", unit: "Index", limit: "60 Min" },
      { parameter: "Lovibond color index", unit: "Single", limit: "-" },
      { parameter: "Viscosity Mooney ML (1′+4′) 100°C", unit: "Index", limit: "60 ± 5" },
    ],
    production: {
      title: "PRODUCTION PROCESS OF RUBBER SVR CV OF NAM DAT COMPANY",
      content: "Depending on the specific requirements of each customer, SVR CV rubber products will be mixed to meet the requirements of the customer.",
    },
    specifications: {
      placeOfOrigin: "Made in Vietnam, Natural Rubber, TCVN",
      weight: "33.333 KGS/block",
      dimensions: {
        length: "670mm",
        width: "330mm",
        height: "170mm",
      },
      packaging: "Wooden Pallets, Loose bales, Shrinkwrap Pallets",
      payment: "L/C, DP, DA, TT, TT Prepayment",
      delivery: "NAM DAT warehouse, FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: 'min 1 cont 20"/order in 1 shipment',
    },
  },
  "compound-mixture": {
    name: "Compound - Mixture Rubber",
    shortName: "Compound Rubber",
    fullName: "High Quality Cheap Price COMPOUND - MIXTURE RUBBER made in Vietnam",
    image: "/compound-mixture-rubber-custom-blend-industrial.jpg",
    category: "COMPOUND -MIXTURE RUBBER",
    definition: {
      title: "DEFINITION OF RUBBER COMPATIBILITY",
      content:
        "Mixture rubber (Mixed rubber) is the common name of SVR 3L, SVR 10 nuggets that are further mixed with artificial rubber SBR1502. Two main types of Mixture rubber include: Mixture Rubber SVR 3L and SBR1502, and Mixture Rubber SVR10 and SBR1502. Mixture rubber is a mixture of SVR 3L, SVR 10 nuggets of rubber mixed with artificial rubber SBR1502. Mixture rubber is very popular in the Chinese market because the import tax of Mixture rubber in the Chinese market is 0%.",
    },
    application: {
      title: "QUALITY STANDARDS OF MIXTURE RUBBER",
      content: "Quality standards according to customer requirements. Depending on the specific requirements of each customer, compound rubber and mixture rubber products will be mixed to meet exact specifications.",
      useCases: [
        "Custom industrial applications",
        "Technical components requiring specific properties",
        "Cost-optimized rubber products",
        "Export markets with specific regulations",
        "Custom moldings",
        "Industrial seals",
      ],
    },
    highlights: ["Custom formulations", "Optimized cost-performance ratio", "Flexible specifications", "Consistent quality control"],
    technicalSpecs: [
      { parameter: "Formulation", unit: "-", limit: "Per customer spec" },
      { parameter: "Quality control", unit: "-", limit: "TCVN 3769:2016" },
      { parameter: "Custom blending", unit: "-", limit: "Available" },
      { parameter: "Testing", unit: "-", limit: "Full QC available" },
    ],
    production: {
      title: "MIXTURE RUBBER PRODUCTION PROCESS OF NAM DAT COMPANY",
      content:
        "Depending on the specific requirements of each customer, a mixture of rubber products will be mixed to meet the requirements of the customer. We produce compound rubber's quality standards according to customers' requirements.",
    },
    specifications: {
      placeOfOrigin: "Made in Vietnam",
      weight: "33.333 KGS/block",
      dimensions: {
        length: "670mm",
        width: "330mm",
        height: "170mm",
      },
      packaging: "Wooden Pallets, Loose bales, Shrinkwrap Pallets",
      payment: "L/C, DP, DA, TT, TT Prepayment",
      delivery: "NAM DAT warehouse, FOB, CIF, CFR",
      standard: "TCVN 3769:2016",
      moq: "Minimum order: 20 tons",
    },
  },
};

export async function generateStaticParams() {
  return Object.keys(productData).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = productData[slug];
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://namdatrubber.com';

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const description = `${product.definition.content.substring(0, 140)}... Technical specifications, applications, and pricing for ${product.shortName}. TCVN 3769:2016 certified.`;

  return {
    title: `${product.name} - Technical Specifications & Pricing | Nam Đạt Rubber`,
    description,
    keywords: [
      product.name,
      product.shortName,
      "natural rubber",
      "Vietnam rubber",
      "TCVN 3769:2016",
      "rubber manufacturer",
      "rubber exporter",
      ...product.application.useCases,
    ],
    openGraph: {
      title: `${product.name} - Premium Natural Rubber | Nam Đạt Rubber`,
      description,
      type: "website",
      url: `${baseUrl}/products/${slug}`,
      images: [
        {
          url: product.image || "/placeholder.svg",
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Nam Đạt Rubber`,
      description,
      images: [product.image || "/placeholder.svg"],
    },
    alternates: {
      canonical: `/products/${slug}`,
      languages: {
        "en-US": `/products/${slug}`,
        "vi-VN": `/vi/products/${slug}`,
      },
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productData[slug];

  if (!product) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://namdatrubber.com';
  
  // Product structured data
  const productSchema: Product = {
    '@type': 'Product',
    name: product.name,
    description: product.definition.content,
    image: [`${baseUrl}${product.image}`],
    brand: {
      '@type': 'Brand',
      name: 'Nam Đạt Rubber',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'Nam Đạt Rubber',
    },
    sku: product.shortName,
    category: product.category,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'USD',
      url: `${baseUrl}/products/${slug}`,
    },
  };

  // Breadcrumb structured data
  const breadcrumbSchema: BreadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${baseUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: `${baseUrl}/products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.shortName,
        item: `${baseUrl}/products/${slug}`,
      },
    ],
  };

  return (
    <>
      <StructuredData type="product" data={productSchema} />
      <StructuredData type="breadcrumb" data={breadcrumbSchema} />
      <main className="min-h-screen">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="py-6 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary">
              Products
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{product.shortName}</span>
          </div>
        </div>
      </nav>

      {/* Product Hero */}
      <section className="py-8 sm:py-10 md:py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl">
              <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
            </div>
            <div className="space-y-4 sm:space-y-6">
              <div className="inline-block px-3 py-1 bg-primary text-primary-foreground text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">{product.category}</div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance">{product.name}</h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">{product.definition.content}</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
                <Button size="lg" className="font-bold h-11 sm:h-12 text-sm sm:text-base w-full sm:w-auto">
                  Request Quote
                </Button>
                <Button size="lg" variant="outline" className="font-bold h-11 sm:h-12 text-sm sm:text-base w-full sm:w-auto">
                  <Download className="mr-2 h-4 w-4" />
                  Technical Data Sheet
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-10 sm:mb-12 md:mb-16">
            {/* Highlights */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Highlights
                </h3>
                <ul className="space-y-3">
                  {product.highlights.map((highlight: string) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-0.5">•</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Packaging Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Packaging
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground">Weight:</dt>
                    <dd className="text-muted-foreground">{product.specifications.weight}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Dimensions:</dt>
                    <dd className="text-muted-foreground">
                      {product.specifications.dimensions.length} × {product.specifications.dimensions.width} × {product.specifications.dimensions.height}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Type:</dt>
                    <dd className="text-muted-foreground">{product.specifications.packaging}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            {/* Logistics */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  Logistics
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-foreground flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Origin:
                    </dt>
                    <dd className="text-muted-foreground ml-6">{product.specifications.placeOfOrigin}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Delivery:</dt>
                    <dd className="text-muted-foreground">{product.specifications.delivery}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Payment:
                    </dt>
                    <dd className="text-muted-foreground ml-6">{product.specifications.payment}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">MOQ:</dt>
                    <dd className="text-muted-foreground font-bold text-primary">{product.specifications.moq}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>

          {/* Applications */}
          <div className="mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{product.application.title}</h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8">{product.application.content}</p>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {product.application.useCases.map((useCase: string) => (
                <div key={useCase} className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-muted/50 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
                  <span className="text-sm sm:text-base font-medium">{useCase}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Technical Specifications</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              Quality criteria according to <strong>{product.specifications.standard}</strong>
            </p>
            <Card className="overflow-hidden">
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <table className="w-full min-w-[500px]">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-bold uppercase tracking-wider">Parameter</th>
                      <th className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-bold uppercase tracking-wider">Unit</th>
                      <th className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-bold uppercase tracking-wider">Specification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {product.technicalSpecs.map((spec: any) => (
                      <tr key={spec.parameter} className="hover:bg-muted/30 transition-colors">
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium">{spec.parameter}</td>
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-xs sm:text-sm text-muted-foreground">{spec.unit}</td>
                        <td className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-xs sm:text-sm font-bold text-primary">{spec.limit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Production Process */}
          <div className="bg-muted/30 rounded-xl sm:rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">{product.production.title}</h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">{product.production.content}</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Interested in {product.shortName}?</h2>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 opacity-90 max-w-2xl mx-auto">Contact our technical sales team for detailed specifications, pricing, and delivery schedules</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button size="lg" variant="secondary" className="h-11 sm:h-12 text-sm sm:text-base w-full sm:w-auto" asChild>
              <Link href="/contact">Request Quote</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 h-11 sm:h-12 text-sm sm:text-base w-full sm:w-auto" asChild>
              <Link href="/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                View All Products
              </Link>
            </Button>
          </div>
        </div>
      </section>
      </main>
    </>
  );
}
