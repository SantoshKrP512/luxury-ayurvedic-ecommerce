'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Eye } from 'lucide-react';

const products = [
  { id: 1, name: 'Ashwagandha Forte', category: 'Supplements', price: '$45.00', stock: 124, status: 'In Stock', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecee?q=80&w=2070' },
  { id: 2, name: 'Turmeric Gold', category: 'Supplements', price: '$32.50', stock: 85, status: 'Low Stock', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=2042' },
  { id: 3, name: 'Brahmi Brain', category: 'Wellness', price: '$28.00', stock: 0, status: 'Out of Stock', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070' },
  { id: 4, name: 'Amla Extract', category: 'Hair Care', price: '$19.99', stock: 210, status: 'In Stock', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1974' },
];

const ProductsPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Ritual Catalog</h1>
          <p className="text-muted-foreground mt-1">Manage your collection of Ayurvedic healing products.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-accent text-white rounded-xl font-bold hover:bg-accent/90 transition-all shadow-xl shadow-accent/20 w-fit uppercase tracking-widest text-xs">
          <Plus className="w-5 h-5" />
          Add New Ritual
        </button>
      </div>

      <div className="bg-card border border-border rounded-3xl luxury-shadow overflow-hidden">
        {/* Table Filters */}
        <div className="p-8 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search rituals..."
              className="w-full bg-muted/30 border border-border/50 rounded-2xl py-3 pl-12 pr-4 text-sm text-foreground focus:outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent/50 transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-5 py-3 bg-muted/50 border border-border/50 rounded-2xl text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted transition-all">
              <Filter className="w-4 h-4" />
              Filters
            </button>
            <select className="bg-muted/50 border border-border/50 rounded-2xl px-5 py-3 text-xs font-bold uppercase tracking-widest text-muted-foreground focus:outline-none hover:bg-muted transition-all">
              <option>Recently Added</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Stock: Low to High</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/30 text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em]">
                <th className="px-8 py-5">Product Ritual</th>
                <th className="px-8 py-5">Category</th>
                <th className="px-8 py-5">Value</th>
                <th className="px-8 py-5">Inventory</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-muted/20 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden border border-border bg-muted flex-shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-bold text-foreground group-hover:text-accent transition-colors">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{product.category}</span>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-foreground">{product.price}</td>
                  <td className="px-8 py-6 text-sm text-muted-foreground">{product.stock} units</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      product.status === 'In Stock' ? 'bg-emerald-500/10 text-emerald-500' :
                      product.status === 'Low Stock' ? 'bg-amber-500/10 text-amber-500' :
                      'bg-rose-500/10 text-rose-500'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <button className="p-2.5 bg-muted/50 hover:bg-accent/10 hover:text-accent rounded-xl transition-all text-muted-foreground">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-muted/50 hover:bg-primary/10 hover:text-primary rounded-xl transition-all text-muted-foreground">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-muted/50 hover:bg-rose-500/10 hover:text-rose-500 rounded-xl transition-all text-muted-foreground">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;

