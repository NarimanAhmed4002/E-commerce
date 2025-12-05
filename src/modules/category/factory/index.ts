import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { Category } from '../entities/category.entity';
import slugify from 'slugify';

@Injectable()
export class CategoryFactoryService {
  createCategory(createCategoryDTO: CreateCategoryDto, user: any) {
    const category = new Category();
    category.name = createCategoryDTO.name;
    category.logo = createCategoryDTO.logo;
    category.slug = slugify(createCategoryDTO.name, {
      replacement: '-',
      lower: true,
      trim: true,
    });
    category.createdBy = user._id;
    return category;
  }
}
