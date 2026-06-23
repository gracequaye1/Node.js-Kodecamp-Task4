import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodosService {
  // This is your "list" the assignment is talking about
  // It starts empty and lives in memory
  private todos: Todo[] = [];
  private nextId = 1;

  // GET all todos - just return the whole array
  findAll(): Todo[] {
    return this.todos;
  }

  // GET one todo by id - search the array for a match
  findOne(id: number): Todo {
    const todo = this.todos.find((t) => t.id === id);

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    return todo;
  }

  // POST - create a new todo and add it to the array
  create(createTodoDto: CreateTodoDto): Todo {
    const newTodo: Todo = {
      id: this.nextId++,  // auto-generate the id
      ...createTodoDto,   // spread in title, description, status
    };

    this.todos.push(newTodo);
    return newTodo;
  }

  // PUT - find the todo and update it
  update(id: number, updateTodoDto: UpdateTodoDto): Todo {
    const todo = this.findOne(id);
    Object.assign(todo, updateTodoDto);
    return todo;
  }

  // DELETE - find and remove from the array
  remove(id: number): void {
    const index = this.todos.findIndex((t) => t.id === id);

    if (index === -1) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    this.todos.splice(index, 1);
  }
}
