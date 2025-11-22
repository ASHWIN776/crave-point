"use client";

import { useState, useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MenuItem } from '@/lib/types';
import { exportToCSV } from '@/lib/csv-export';
import { Download, ChevronLeft, ChevronRight } from 'lucide-react';

interface MenuTableProps {
  menu: MenuItem[];
  restaurantName: string;
}

const ITEMS_PER_PAGE = 10;

export function MenuTable({ menu, restaurantName }: MenuTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(menu.map((item) => item.category));
    return Array.from(cats).sort();
  }, [menu]);

  // Filter menu items
  const filteredMenu = useMemo(() => {
    return menu.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.name_english.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        categoryFilter === 'all' || item.category === categoryFilter;

      const matchesDietary =
        dietaryFilter === 'all' ||
        (dietaryFilter === 'vegetarian' && item.is_vegetarian === 'true') ||
        (dietaryFilter === 'vegan' && item.is_vegan === 'true') ||
        (dietaryFilter === 'gluten-free' && item.is_gluten_free === 'true');

      return matchesSearch && matchesCategory && matchesDietary;
    });
  }, [menu, searchTerm, categoryFilter, dietaryFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredMenu.length / ITEMS_PER_PAGE);
  const paginatedMenu = filteredMenu.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Reset to page 1 when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [searchTerm, categoryFilter, dietaryFilter]);

  const handleExport = () => {
    exportToCSV(filteredMenu, `${restaurantName}-menu.csv`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search menu items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="sm:max-w-xs"
        />
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="sm:w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={dietaryFilter} onValueChange={setDietaryFilter}>
          <SelectTrigger className="sm:w-[180px]">
            <SelectValue placeholder="Dietary" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Options</SelectItem>
            <SelectItem value="vegetarian">Vegetarian</SelectItem>
            <SelectItem value="vegan">Vegan</SelectItem>
            <SelectItem value="gluten-free">Gluten Free</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={handleExport} variant="outline" className="sm:ml-auto">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Options</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedMenu.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No menu items found
                </TableCell>
              </TableRow>
            ) : (
              paginatedMenu.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.name_english}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{item.category}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">¥{item.price}</TableCell>
                  <TableCell className="max-w-xs">
                    <div className="line-clamp-2 text-sm">{item.description}</div>
                    {item.portion_size && (
                      <div className="text-xs text-muted-foreground mt-1">
                        {item.portion_size}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {item.is_vegetarian === 'true' && (
                        <Badge variant="outline" className="text-xs">
                          Veg
                        </Badge>
                      )}
                      {item.is_vegan === 'true' && (
                        <Badge variant="outline" className="text-xs">
                          Vegan
                        </Badge>
                      )}
                      {item.is_gluten_free === 'true' && (
                        <Badge variant="outline" className="text-xs">
                          GF
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{' '}
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredMenu.length)} of{' '}
            {filteredMenu.length} items
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <span className="text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
