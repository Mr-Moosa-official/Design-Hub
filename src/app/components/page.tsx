"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { components } from "@/lib/data";
import { Button } from "@/components/ui/button";

function ComponentsContent() {
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const initialCategory = searchParams.get("category") || "All";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const categories = ["All", ...Array.from(new Set(components.map((c) => c.category)))];

  const filteredComponents = useMemo(() => {
    return components.filter((component) => {
      const matchesCategory =
        selectedCategory === "All" || component.category === selectedCategory;
      const matchesSearch =
        component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        component.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        component.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          Component Library
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Browse our extensive library of UI components. Each one is designed to be accessible, customizable, and easy to use.
        </p>
      </div>

      <div className="sticky top-16 z-40 bg-background/80 backdrop-blur-sm py-4 mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search components..."
            className="w-full rounded-lg bg-card pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
            {categories.map(category => (
                <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'secondary'}
                    onClick={() => setSelectedCategory(category)}
                >
                    {category}
                </Button>
            ))}
        </div>
      </div>

      {filteredComponents.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredComponents.map((component) => (
            <Link href={`/components/${component.id}`} key={component.id} className="group">
              <Card className="h-full hover:border-primary transition-colors duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <CardTitle className="font-headline">{component.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    {component.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">{component.category}</Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-lg font-medium">No components found</p>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filter.</p>
        </div>
      )}
    </div>
  );
}

export default function ComponentsPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center">Loading components...</div>}>
      <ComponentsContent />
    </Suspense>
  );
}
