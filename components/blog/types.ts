export interface BlogItem {
  id: string;
  title: string;
  content: string;
  category: string;
  image: string[];
  createdAt: string;
  updatedAt: string;
  author?: string;
  readTime?: string;
}

export interface BlogCategorySelectProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
}

export interface BlogGridProps {
  blogs: BlogItem[];
}

export interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface BlogSearchInputProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
}
