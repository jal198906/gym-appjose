import { Router } from "express";
import { asyncHandler } from "../../../shared/http/asyncHandler";
import { GetOverviewUseCase } from "../application/get-overview.use-case";
import { OverviewController } from "./overview.controller";

export const overviewRouter = Router();

const getOverviewUseCase = new GetOverviewUseCase();
const overviewController = new OverviewController(getOverviewUseCase);

overviewRouter.get("/", asyncHandler((req, res) => overviewController.getOverview(req, res)));
