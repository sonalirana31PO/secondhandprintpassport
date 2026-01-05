import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Grid3X3,
  List,
  SlidersHorizontal,
  X,
  MapPin,
  Calendar,
  Gauge,
  ArrowUpDown,
} from 'lucide-react';
import { mockMachines } from '@/lib/mockData';
import type { Machine, MachineType, MachineStatus } from '@/lib/types';
import { StatusChip } from '@/components/StatusChip';
import { ConditionBadge } from '@/components/ConditionBadge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

const BRANDS = ['Heidelberg', 'KBA', 'Komori', 'Manroland', 'Polar', 'Stahl'];
const TYPES: { value: MachineType; label: string }[] = [
  { value: 'offset', label: 'Offset' },
  { value: 'digital', label: 'Digital' },
  { value: 'flexo', label: 'Flexographic' },
  { value: 'finishing', label: 'Finishing' },
  { value: 'cutting', label: 'Cutting' },
  { value: 'binding', label: 'Binding' },
];

export function MachineCatalog() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'year' | 'condition'>('year');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<MachineType[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<MachineStatus[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);

  const filteredMachines = useMemo(() => {
    let result = [...mockMachines];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.brand.toLowerCase().includes(query) ||
          m.model.toLowerCase().includes(query) ||
          m.serialNumber.toLowerCase().includes(query)
      );
    }

    // Brand filter
    if (selectedBrands.length > 0) {
      result = result.filter((m) => selectedBrands.includes(m.brand));
    }

    // Type filter
    if (selectedTypes.length > 0) {
      result = result.filter((m) => selectedTypes.includes(m.type));
    }

    // Status filter
    if (selectedStatuses.length > 0) {
      result = result.filter((m) => selectedStatuses.includes(m.status));
    }

    // Price range filter
    result = result.filter((m) => m.price >= priceRange[0] && m.price <= priceRange[1]);

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'year':
        result.sort((a, b) => b.year - a.year);
        break;
      case 'condition':
        result.sort((a, b) => b.condition - a.condition);
        break;
    }

    return result;
  }, [searchQuery, selectedBrands, selectedTypes, selectedStatuses, priceRange, sortBy]);

  const activeFiltersCount =
    selectedBrands.length + selectedTypes.length + selectedStatuses.length;

  const clearFilters = () => {
    setSelectedBrands([]);
    setSelectedTypes([]);
    setSelectedStatuses([]);
    setPriceRange([0, 1000000]);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleType = (type: MachineType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleStatus = (status: MachineStatus) => {
    setSelectedStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Machine Catalog</h2>
          <p className="mt-1 text-slate-500">
            {filteredMachines.length} machines available
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search by name, brand, model, or serial number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={sortBy} onValueChange={(v) => setSortBy(v as typeof sortBy)}>
          <SelectTrigger className="w-[180px]">
            <ArrowUpDown className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="year">Newest First</SelectItem>
            <SelectItem value="condition">Best Condition</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge className="ml-1 h-5 w-5 rounded-full bg-blue-600 p-0 text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filter Machines</SheetTitle>
              <SheetDescription>Narrow down your search</SheetDescription>
            </SheetHeader>
            <ScrollArea className="h-[calc(100vh-180px)] pr-4">
              <div className="mt-6 space-y-6">
                {/* Brand Filter */}
                <div>
                  <h4 className="mb-3 font-medium text-slate-900">Brand</h4>
                  <div className="space-y-2">
                    {BRANDS.map((brand) => (
                      <div key={brand} className="flex items-center space-x-2">
                        <Checkbox
                          id={`brand-${brand}`}
                          checked={selectedBrands.includes(brand)}
                          onCheckedChange={() => toggleBrand(brand)}
                        />
                        <Label htmlFor={`brand-${brand}`} className="text-sm">
                          {brand}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Type Filter */}
                <div>
                  <h4 className="mb-3 font-medium text-slate-900">Machine Type</h4>
                  <div className="space-y-2">
                    {TYPES.map((type) => (
                      <div key={type.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={`type-${type.value}`}
                          checked={selectedTypes.includes(type.value)}
                          onCheckedChange={() => toggleType(type.value)}
                        />
                        <Label htmlFor={`type-${type.value}`} className="text-sm">
                          {type.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Status Filter */}
                <div>
                  <h4 className="mb-3 font-medium text-slate-900">Status</h4>
                  <div className="space-y-2">
                    {(['available', 'reserved', 'under-inspection'] as MachineStatus[]).map(
                      (status) => (
                        <div key={status} className="flex items-center space-x-2">
                          <Checkbox
                            id={`status-${status}`}
                            checked={selectedStatuses.includes(status)}
                            onCheckedChange={() => toggleStatus(status)}
                          />
                          <Label htmlFor={`status-${status}`} className="text-sm capitalize">
                            {status.replace('-', ' ')}
                          </Label>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <Separator />

                <Button variant="outline" className="w-full" onClick={clearFilters}>
                  <X className="mr-2 h-4 w-4" />
                  Clear All Filters
                </Button>
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>

        <div className="flex items-center rounded-lg border border-slate-200">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="icon"
            className="rounded-r-none"
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="icon"
            className="rounded-l-none"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-500">Active filters:</span>
          {selectedBrands.map((brand) => (
            <Badge key={brand} variant="secondary" className="gap-1">
              {brand}
              <X className="h-3 w-3 cursor-pointer" onClick={() => toggleBrand(brand)} />
            </Badge>
          ))}
          {selectedTypes.map((type) => (
            <Badge key={type} variant="secondary" className="gap-1 capitalize">
              {type}
              <X className="h-3 w-3 cursor-pointer" onClick={() => toggleType(type)} />
            </Badge>
          ))}
          {selectedStatuses.map((status) => (
            <Badge key={status} variant="secondary" className="gap-1 capitalize">
              {status.replace('-', ' ')}
              <X className="h-3 w-3 cursor-pointer" onClick={() => toggleStatus(status)} />
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear all
          </Button>
        </div>
      )}

      {/* Results */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMachines.map((machine) => (
            <MachineCard key={machine.id} machine={machine} onClick={() => navigate(`/machines/${machine.id}`)} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMachines.map((machine) => (
            <MachineListItem
              key={machine.id}
              machine={machine}
              onClick={() => navigate(`/machines/${machine.id}`)}
            />
          ))}
        </div>
      )}

      {filteredMachines.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Filter className="mb-4 h-12 w-12 text-slate-300" />
          <h3 className="text-lg font-semibold text-slate-900">No machines found</h3>
          <p className="mt-1 text-slate-500">Try adjusting your filters or search query</p>
          <Button variant="outline" className="mt-4" onClick={clearFilters}>
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}

function MachineCard({ machine, onClick }: { machine: Machine; onClick: () => void }) {
  return (
    <Card
      className="cursor-pointer overflow-hidden transition-all hover:border-blue-300 hover:shadow-lg"
      onClick={onClick}
    >
      <div className="aspect-video bg-slate-100">
        <img
          src={machine.images[0]}
          alt={machine.name}
          className="h-full w-full object-cover"
        />
      </div>
      <CardContent className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <StatusChip status={machine.status} />
          <ConditionBadge score={machine.condition} showLabel={false} size="sm" />
        </div>
        <h3 className="font-semibold text-slate-900">{machine.name}</h3>
        <p className="text-sm text-slate-500">
          {machine.brand} {machine.model}
        </p>

        <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {machine.year}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {machine.location.split(',')[0]}
          </span>
          <span className="flex items-center gap-1">
            <Gauge className="h-3 w-3" />
            {(machine.operatingHours / 1000).toFixed(0)}k hrs
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="font-mono text-xl font-bold text-blue-600">
            €{machine.price.toLocaleString()}
          </p>
          <Badge variant="outline" className="capitalize">
            {machine.type}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

function MachineListItem({ machine, onClick }: { machine: Machine; onClick: () => void }) {
  return (
    <Card
      className="cursor-pointer transition-all hover:border-blue-300 hover:shadow-md"
      onClick={onClick}
    >
      <CardContent className="flex gap-6 p-4">
        <div className="h-32 w-48 shrink-0 overflow-hidden rounded-lg bg-slate-100">
          <img
            src={machine.images[0]}
            alt={machine.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <StatusChip status={machine.status} />
              <ConditionBadge score={machine.condition} size="sm" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">{machine.name}</h3>
            <p className="text-slate-500">
              {machine.brand} {machine.model} • Serial: {machine.serialNumber}
            </p>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {machine.year}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {machine.location}
            </span>
            <span className="flex items-center gap-1">
              <Gauge className="h-4 w-4" />
              {machine.operatingHours.toLocaleString()} hours
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end justify-between">
          <Badge variant="outline" className="capitalize">
            {machine.type}
          </Badge>
          <p className="font-mono text-2xl font-bold text-blue-600">
            €{machine.price.toLocaleString()}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
