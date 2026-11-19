import type { Request, Response } from "express";
import { GetOverviewUseCase } from "../application/get-overview.use-case";

export class OverviewController {
  constructor(private readonly getOverviewUseCase: GetOverviewUseCase) {}

  async getOverview(_req: Request, res: Response): Promise<void> {
    const data = await this.getOverviewUseCase.execute();
    res.json({
      success: true,
      message: "Resumen general obtenido correctamente",
      data,
    });
  }
}
