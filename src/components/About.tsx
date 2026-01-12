import { Award, Shield, Users } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-primary mb-8">
            Quality and Proven Experience
          </h2>
          
          <p className="text-muted-foreground text-lg leading-relaxed mb-12">
            Mevalabs has extensive experience in the development, manufacturing and distribution of products for
            scientific research, diagnostic and industrial laboratories, with a team holding more than 20 years of
            experience in the sector. Mevalabs products are manufactured in production environments that operate in
            accordance with ISO 9001 and ISO 13485, following the most rigorous quality and purity standards required
            by the laboratory sector.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">+20 Years</h3>
              <p className="text-sm text-muted-foreground">experience in the sector</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Award className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">ISO 9001</h3>
              <p className="text-sm text-muted-foreground">Quality certification</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Shield className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">ISO 13485</h3>
              <p className="text-sm text-muted-foreground">Medical devices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
