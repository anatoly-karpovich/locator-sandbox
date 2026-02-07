import { inject, injectable } from "inversify";
import { NextFunction, Request, Response } from "express";
import { Module } from "@core/tasks/types.js";
import { HTTP_CODES } from "@core/httpCodes.js";
import { ITaskAggregatedService, ITaskService } from "@services/index.js";
import { TYPES } from "../container/types.js";
import { ResponseError } from "@errors/index.js";

@injectable()
export class TasksController {
  constructor(
    @inject(TYPES.TaskAggregatedService) private taskAggregatedService: ITaskAggregatedService,
    @inject(TYPES.TaskService) private taskService: ITaskService
  ) {}
  async getById(req: Request, res: Response, next: NextFunction) {
    const id = req.params.id;

    const task = await this.taskService.getById(Array.isArray(id) ? id[0] : id);

    if (!task) return next(new ResponseError(HTTP_CODES.NOT_FOUND, "Task not found"));

    return res.status(HTTP_CODES.OK).json({ task });
  }

  async getByModule(req: Request, res: Response) {
    const module = req.params.module as Module;
    const tasks = await this.taskAggregatedService.getByModule(module);

    return res.status(HTTP_CODES.OK).json({ tasks });
  }

  async getAll(req: Request, res: Response) {
    const tasks = await this.taskAggregatedService.getCatalog();
    return res.status(HTTP_CODES.OK).json(tasks);
  }
}
