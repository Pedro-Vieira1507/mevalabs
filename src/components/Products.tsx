import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
// Adicionei Dna e TestTube2 para os novos produtos de exemplo
import { Download, Grid3X3, Beaker, Pipette, Dna, TestTube2 } from "lucide-react";

// Certifique-se de que o arquivo 'catalogo.pdf' está na pasta 'public'
const DOWNLOAD_LINK = "/MEVALABS CATALOGUE 2025.pdf";

// --- GRUPO 1: Cultura Celular (Seus produtos originais) ---
const group1Products = [
  {
    icon: Grid3X3,
    title: "Plates:",
    description: "Mevalabs cell culture plates are indispensable consumables for cellular visualization and cell treatment procedures, immunofluorescence, clone formation and other experiments involving microscopy."
  },
  {
    icon: Beaker,
    title: "Flasks:",
    description: "Mevalabs cell culture flasks are the most suitable products cell and tissue culture, enabling large-scale cell expansion. They allow convenient and safe handling of cells, ensuring the production of reliable experiments."
  },
  {
    icon: Pipette,
    title: "Serological pipettes:",
    description: "Mevalabs serological pipettes are made from high purity plastic materials, with clear and precise graduations for accurate and efficient sample handling."
  }
];

// --- GRUPO 2: Novos Produtos (Exemplo: Biologia Molecular) ---
// Edite esta lista com os seus novos produtos reais
const group2Products = [
  {
    icon: Pipette,
    title: "Pipette tips:",
    description: "Mevalabs has a wide range of filter and non-fileter pipette tips available as low retention and standard polymer. All tips are produced at DNAse, RNAse and pyrogen free production environment to ensure maximum reliability for PCR and qPCR lab applications."
  },
  {
    icon: TestTube2,
    title: "Centrifuge Tubes:",
    description: "Mevalabs full portfolio of micro tubes (0,6mL, 1,5mL, 2,0mL and 5mL) and centrifuge tubes (15mL and 50mL) are reliable tools for molecular biology applications featuring a high level of purity, user friendly design and sturdiness."
  },
  {
    icon: Pipette, // Reutilizando o ícone de pipeta para ponteiras
    title: "PCR Plates and strips:",
    description: "Mevalabs PCR plates and strips are suitable for PCR and qPCR spplications. Plates are avaibale in various formats (i.e. skirted, non skirted, semi skirted) in transparent and white versions, 0,1mL and 0,2mL to ensure a wide compatibility with the equipment from all major brands available in the market."
  }
];

const Products = () => {
  return (
    <section id="produtos" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Título Geral da Seção */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-4">
            Our Solutions for Your Laboratory
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
           High-quality products to meet the most demanding requirements of scientific research.
          </p>
        </div>
        
        {/* --- BLOCO 1: Cultura Celular --- */}
        <div className="mb-16"> {/* Adicionei uma margem inferior (mb-16) para separar os blocos */}
            <h3 className="text-2xl text-primary/80 font-medium mb-8 text-center md:text-left">
                Consumables for Cell Culture
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {group1Products.map((product, index) => (
                <Card key={index} className="bg-card border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                    <product.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-medium text-foreground mb-4">
                    {product.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                    {product.description}
                    </p>
                </CardContent>
                </Card>
            ))}
            </div>
        </div>

        {/* --- BLOCO 2: Biologia Molecular (O bloco duplicado) --- */}
        <div>
            <h3 className="text-2xl text-primary/80 font-medium mb-8 text-center md:text-left">
                Consumables for Molecular Biology
            </h3>
            {/* Aqui usamos a mesma estrutura de grid, mas mapeamos o group2Products */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {group2Products.map((product, index) => (
                <Card key={index + "g2"} className="bg-card border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                    <product.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-medium text-foreground mb-4">
                    {product.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                    {product.description}
                    </p>
                </CardContent>
                </Card>
            ))}
            </div>
        </div>
        
        {/* Botão de Download */}
        <div className="text-center mt-20">
          <a 
            href={DOWNLOAD_LINK} 
            download="Catalogo_MevaLabs.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button size="lg" className="px-8 py-6 text-base gap-3">
              <Download className="h-5 w-5" />
              Download Full Catalog
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;