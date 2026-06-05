import { Router, Request, Response } from "express";
import { getTodayBookings, getTotalRevenue, getTotalBookings, getBookingsPerMonth } from "../services/dashboardService";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const todayCount = await getTodayBookings();
    const totalRevenue = await getTotalRevenue();
    const totalBookings = await getTotalBookings();
    const bookingsPerMonth = await getBookingsPerMonth();

    res.render("dashboard", {
      todayCount,
      totalRevenue,
      totalBookings,
      bookingsPerMonth
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

export default router;