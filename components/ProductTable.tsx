'use client';

import { useState, useEffect } from 'react';
import { supabase, type Product } from '@/lib/supabase';
import { useFilterStore } from '@/store/filterStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertCircle, Filter, X } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ProductTable() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const { filters, setFilter, resetFilters } = useFilterStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const validateFilters = (): boolean => {
    const errors: Record<string, string> = {};

    if (filters.priceMinFilter && isNaN(Number(filters.priceMinFilter))) {
      errors.priceMin = 'Precio mínimo debe ser un número';
    }
    if (filters.priceMaxFilter && isNaN(Number(filters.priceMaxFilter))) {
      errors.priceMax = 'Precio máximo debe ser un número';
    }
    if (
      filters.priceMinFilter &&
      filters.priceMaxFilter &&
      Number(filters.priceMinFilter) > Number(filters.priceMaxFilter)
    ) {
      errors.priceRange = 'Precio mínimo no puede ser mayor que precio máximo';
    }

    if (filters.stockMinFilter && isNaN(Number(filters.stockMinFilter))) {
      errors.stockMin = 'Stock mínimo debe ser un número';
    }
    if (filters.stockMaxFilter && isNaN(Number(filters.stockMaxFilter))) {
      errors.stockMax = 'Stock máximo debe ser un número';
    }
    if (
      filters.stockMinFilter &&
      filters.stockMaxFilter &&
      Number(filters.stockMinFilter) > Number(filters.stockMaxFilter)
    ) {
      errors.stockRange = 'Stock mínimo no puede ser mayor que stock máximo';
    }

    if (filters.dateStartFilter && !isValidDate(filters.dateStartFilter)) {
      errors.dateStart = 'Fecha inicial inválida';
    }
    if (filters.dateEndFilter && !isValidDate(filters.dateEndFilter)) {
      errors.dateEnd = 'Fecha final inválida';
    }
    if (
      filters.dateStartFilter &&
      filters.dateEndFilter &&
      new Date(filters.dateStartFilter) > new Date(filters.dateEndFilter)
    ) {
      errors.dateRange = 'Fecha inicial no puede ser posterior a fecha final';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const isValidDate = (dateString: string): boolean => {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date.getTime());
  };

  const applyFilters = () => {
    if (!validateFilters()) {
      setFilteredProducts([]);
      return;
    }

    let filtered = [...products];

    if (filters.nameFilter) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(filters.nameFilter.toLowerCase())
      );
    }

    if (filters.categoryFilter) {
      filtered = filtered.filter((p) =>
        p.category.toLowerCase().includes(filters.categoryFilter.toLowerCase())
      );
    }

    if (filters.priceMinFilter) {
      filtered = filtered.filter((p) => p.price >= Number(filters.priceMinFilter));
    }

    if (filters.priceMaxFilter) {
      filtered = filtered.filter((p) => p.price <= Number(filters.priceMaxFilter));
    }

    if (filters.stockMinFilter) {
      filtered = filtered.filter((p) => p.stock >= Number(filters.stockMinFilter));
    }

    if (filters.stockMaxFilter) {
      filtered = filtered.filter((p) => p.stock <= Number(filters.stockMaxFilter));
    }

    if (filters.dateStartFilter) {
      filtered = filtered.filter(
        (p) => new Date(p.created_at) >= new Date(filters.dateStartFilter)
      );
    }

    if (filters.dateEndFilter) {
      filtered = filtered.filter(
        (p) => new Date(p.created_at) <= new Date(filters.dateEndFilter)
      );
    }

    setFilteredProducts(filtered);
  };

  const hasActiveFilters = Object.values(filters).some((value) => value !== '');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Cargando productos...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Card>
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              <Filter className="h-6 w-6" />
              Tabla de Productos con Filtros Avanzados
            </CardTitle>
            {hasActiveFilters && (
              <Button
                onClick={resetFilters}
                variant="outline"
                className="flex items-center gap-2"
              >
                <X className="h-4 w-4" />
                Limpiar Filtros
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {Object.keys(validationErrors).length > 0 && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <ul className="list-disc list-inside">
                  {Object.values(validationErrors).map((error, idx) => (
                    <li key={idx}>{error}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-bold">Nombre</TableHead>
                  <TableHead className="font-bold">Categoría</TableHead>
                  <TableHead className="font-bold">Fecha Creación</TableHead>
                </TableRow>
                <TableRow className="bg-muted/30">
                  <TableHead>
                    <Input
                      placeholder="Buscar nombre..."
                      value={filters.nameFilter}
                      onChange={(e) => setFilter('nameFilter', e.target.value)}
                      className="h-9"
                    />
                  </TableHead>
                  <TableHead>
                    <Input
                      placeholder="Buscar categoría..."
                      value={filters.categoryFilter}
                      onChange={(e) => setFilter('categoryFilter', e.target.value)}
                      className="h-9"
                    />
                  </TableHead>
                  <TableHead>
                    <div className="space-y-2">
                      <Input
                        placeholder="Desde..."
                        value={filters.dateStartFilter}
                        onChange={(e) => setFilter('dateStartFilter', e.target.value)}
                        className="h-9"
                        type="date"
                      />
                      <Input
                        placeholder="Hasta..."
                        value={filters.dateEndFilter}
                        onChange={(e) => setFilter('dateEndFilter', e.target.value)}
                        className="h-9"
                        type="date"
                      />
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      {Object.keys(validationErrors).length > 0
                        ? 'Corrige los errores de validación para ver resultados'
                        : 'No se encontraron productos con los filtros aplicados'}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell>
                        {new Date(product.created_at).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Mostrando {filteredProducts.length} de {products.length} productos
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
