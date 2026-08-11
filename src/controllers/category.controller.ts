import { Request, Response, NextFunction } from 'express';
import { CategoryService } from '../services/category.service';
import { AppError } from '../middleware/error.middleware';

export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  list = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const categories = await this.categoryService.getCategories();
      res.json({ data: categories });
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      if (Number.isNaN(id)) {
        throw new AppError(400, 'Invalid category id');
      }

      const category = await this.categoryService.getCategoryById(id);
      if (!category) {
        throw new AppError(404, `Category with id ${id} not found`);
      }

      res.json(category);
    } catch (error) {
      next(error);
    }
  };
}
