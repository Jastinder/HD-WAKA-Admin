import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"

import { Search,  ChevronLeft, ChevronRight, Edit, Trash2, Eye } from "lucide-react"
import { Input } from "@/components/ui/input"
import Button from "../Button";
import DeleteModal from "./DeleteModal"
import { cn } from "@/lib/utils";

type DataTableProps = {
  data?: any[];
  title?: string | null;
  searchable?: boolean;
  paginated?: boolean;
  itemsPerPage?: number;
  searchPlaceholder?: string;
  showViewButton?: boolean;
  showEditButton?: boolean;
  showDeleteButton?: boolean;
  sortable?: boolean;
  view?: string;
  onView?: (item: any) => void;
  showBackButton?: boolean;
  onBack?: () => void;
  onEdit?: (item: any) => void;
  onStatusToggle?: (id: string | number, value: string) => void;
};

export default function DataTable({ 
  data = [], 
  title = "Data Table", 
  searchable = true,
  paginated = false,
  itemsPerPage = 10,
  searchPlaceholder = "Search...",
  showViewButton = true,
  showEditButton = true,
  showDeleteButton = true,
  sortable = true,
  view,
  onView,
  showBackButton = false,
  onBack,
  onEdit,
  onStatusToggle
}: DataTableProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [itemToDelete, setItemToDelete] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const filteredData = useMemo(() => {
    if (!searchable || !searchTerm) return data
    
    return data.filter(item => {
      // Search through all string properties
      return Object.values(item).some(value => 
        typeof value === 'string' && 
        value.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })
  }, [data, searchTerm, searchable])

  const sortedData = useMemo(() => {
    if (!sortable || !sortColumn) return filteredData

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortColumn]
      const bValue = b[sortColumn]

      if (aValue === undefined || aValue === null) return 1
      if (bValue === undefined || bValue === null) return -1

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue
      }

      const aStr = String(aValue).toLowerCase()
      const bStr = String(bValue).toLowerCase()

      if (aStr < bStr) return sortDirection === 'asc' ? -1 : 1
      if (aStr > bStr) return sortDirection === 'asc' ? 1 : -1
      return 0
    })
  }, [filteredData, sortable, sortColumn, sortDirection])

  const totalPages = Math.ceil(sortedData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentData = paginated ? sortedData.slice(startIndex, endIndex) : sortedData

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages))
  }

  const handleSearch = (value) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }

  const handleSort = (column: string) => {
    if (!sortable) return

    if (sortColumn === column) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortDirection('asc')
    }
  }

  const handleDeleteClick = (item) => {
    setItemToDelete(item)
    setDeleteModalOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (itemToDelete) {
      setIsDeleting(true)
      console.log('Deleting item:', itemToDelete.id)
      
      // Simulate delete operation
      setTimeout(() => {
        setIsDeleting(false)
        setDeleteModalOpen(false)
        setItemToDelete(null)
        // Here you would typically call a delete function passed as props
        // or emit an event to parent component
      }, 1000)
    }
  }

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false)
    setItemToDelete(null)
    setIsDeleting(false)
  }

  // Get column headers from the first item and exclude image column
  const columns = data.length > 0 ? Object.keys(data[0]).filter(col => col !== 'nameimage') : []

  const renderCellContent = (item, column) => {
    const value = item[column]
    
    // Handle different data types
    if (column === 'status') {
      const raw = String(value ?? '').toLowerCase()
      const rowKey = item.id ?? item.transactionId ?? ''

      if (raw === 'paid' || raw === 'pending' || raw === 'failed') {
        const label = String(value ?? '').replace(/^\w/, (c) => c.toUpperCase())
        return (
          <div
            className={cn(
              'text-12 font-medium capitalize inline-flex items-center  ',
              raw === 'paid' &&
                'text-[#1db123]',
              raw === 'pending' &&
                'text-[#f3b808]',
              raw === 'failed' &&
                'text-danger'
            )}
          >
            <span className={cn(
              'w-1.5 h-1.5 inline-block rounded-full mr-2',
              raw === 'paid' &&
                'bg-[#1db123]',
              raw === 'pending' &&
                'bg-[#f3b808]',
              raw === 'failed' &&
                'bg-danger'
            )}></span>{label}
          </div>
        )
      }

      if (raw === 'active' || raw === 'inactive') {
        return (
          <div className="flex items-center">
            <Switch
              id={`status-switch-${rowKey}`}
              defaultChecked={raw === 'active'}
              onCheckedChange={(checked) => {
                const newValue = checked ? 'active' : 'inactive'
                if (onStatusToggle) {
                  onStatusToggle(item.id ?? item.transactionId, newValue)
                }
              }}
            />
          </div>
        )
      }

      return value
    }
    
    if (column === 'images') {
      return (
        <div className="w-12 h-12 rounded-full overflow-hidden">
          {item.images ? (
            <img 
              src={item.images} 
              alt={item.name || 'User'} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-primary rounded-full flex items-center justify-center text-white font-bold text-14">
              {item.name ? item.name.split(' ').map(n => n[0]).join('') : 'U'}
            </div>
          )}
        </div>
      )
    }
    
    if (column === 'name') {
      return (
        <div className="flex items-center gap-3">
          {item.nameimage && (
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img 
                src={item.nameimage} 
                alt={value} 
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div>
            <div>{value}</div>
            {/* <div className="text-sm text-gray-500">{item.email}</div> */}
          </div>
        </div>
      )
    }
    
    if (column === 'actions') {
      return (
        <div className="flex items-center gap-2 justify-start">
          {showViewButton && (
            <Button 
              variant={null}
              size="sm" 
              className="h-auto! text-primary p-0!"
              onClick={() => {
                console.log('View item:', item.id);
                if (onView) {
                  onView(item);
                } else if (view) {
                  navigate(view);
                }
              }}
            >
              <Eye className="h-5 w-5" />
            </Button>
          )}
          {showEditButton && (
            <Button 
              variant={null} 
              size="sm" 
              className="h-auto! text-gray-600 p-0!"
              onClick={() => onEdit && onEdit(item)}
            >
              <Edit className="h-5 w-5" />
            </Button>
          )}
          {showDeleteButton && (
            <Button 
              variant={null} 
              size="sm" 
              className="h-auto! text-danger p-0!"
              onClick={() => handleDeleteClick(item)}
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          )}
        </div>
      )
    }
    
    return value
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <div>
          <h2 className="text-20 font-semibold text-black">{title}</h2>
        </div>
        {(searchable) && (
          <div className="flex flex-col sm:flex-row gap-2">
            {searchable && (
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="ps-10 h-42 w-full shadow-none focus:shadow-none outline-none focus:outline-none rounded-4 border-1 border-input bg-white px-4 py-3 text-14 text-black placeholder:text-para transition-all focus:border-primary focus:outline-none"
                />
              </div>
            )}
          </div>
        )}
      </div>

      <div className="border-1 border-input rounded-2 overflow-hidden mb-3">
        <Table>
          <TableHeader className="bg-primary/10">
            <TableRow className="border-b-2 border-gray-200">
              {columns.map((column) => (
                <TableHead 
                  key={column}
                  className={`text-black font-bold text-14 px-6 py-4 ${
                    column === 'actions' ? 'text-left' : 'cursor-pointer select-none'
                  }`}
                  onClick={() => {
                    if (sortable && column !== 'actions') handleSort(column)
                  }}
                >
                  <div className="inline-flex items-center gap-1">
                    <span>{column.charAt(0).toUpperCase() + column.slice(1).replace(/([A-Z])/g, ' $1')}</span>
                    {sortable && column !== 'actions' && sortColumn === column && (
                      <span>{sortDirection === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <p className="text-black text-20 font-medium">No data found</p>
                </TableCell>
              </TableRow>
            ) : (
              currentData.map((item, index) => (
                <TableRow 
                  key={item.id || index}
                  className={`border-b border-gray-100 transition-all duration-200 ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                  }`}
                >
                  {columns.map((column) => (
                    <TableCell 
                      key={column}
                      className={`text-12 text-para px-6 py-4 ${
                        column === 'actions' ? 'text-left' : ''
                      }`}
                    >
                      {renderCellContent(item, column)}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {paginated && (filteredData.length > 0) && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-14 text-gray-600">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} items
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="h-42! w-42! p-0! rounded-2 border-1 border-input hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" /></Button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChange(page)}
                  className={`h-42! w-42! p-0! rounded-2 ${
                    currentPage === page 
                      ? 'bg-primary text-white border-0' 
                      : 'border-1 border-input hover:border-primary'
                  }`}
                >
                  {page}
                </Button>
              ))}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="h-42! w-42! p-0! rounded-2 border-1 border-input hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
            ><ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <DeleteModal
        isOpen={deleteModalOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
      />
    </div>
  )
}
