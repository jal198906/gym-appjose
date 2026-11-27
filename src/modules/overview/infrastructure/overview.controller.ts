import type { Request, Response } from "express";
import { GetOverviewUseCase } from "../application/get-overview.use-case";

export class OverviewController {
  constructor(private readonly getOverviewUseCase: GetOverviewUseCase) {}

  async getOverview(_req: Request, res: Response): Promise<void> {
    const fullData = await this.getOverviewUseCase.execute();

    // Se omite infoServidor del payload de datos para alinear
    // exactamente con la interfaz GymOverviewData del frontend.
    const { infoServidor: _, ...data } = fullData;

    res
      .setHeader("Content-Type", "application/json; charset=utf-8")
      .json({
        success: true,
        message: "Resumen general obtenido correctamente",
        data,
      });
  }
}
