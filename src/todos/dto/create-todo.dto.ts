import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TodoStatus } from '../enums/todo-status.enum';

export class CreateTodoDto {
  @ApiProperty({ example: 'Learn NestJS' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Study CRUD operations' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ enum: TodoStatus, example: TodoStatus.PENDING })
  @IsEnum(TodoStatus)
  status!: TodoStatus;
}
