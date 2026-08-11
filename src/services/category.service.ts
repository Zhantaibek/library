import { CategoryDetailDto, CategoryDto } from '../dto/book.dto';
import { toCategoryDetailDto, toCategoryDto } from '../mappers';
import { CategoryRepository } from '../repositories/category.repository';

export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async getCategories(): Promise<CategoryDto[]> {
    const categories = await this.categoryRepository.findAll();
    return categories.map(toCategoryDto);
  }

  async getCategoryById(id: number): Promise<CategoryDetailDto | null> {
    const category = await this.categoryRepository.findById(id);
    return category ? toCategoryDetailDto(category) : null;
  }
}
