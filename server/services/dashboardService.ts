import sql from './db';

export async function getTodayBookings(): Promise<number> {
  try {
    const today = new Date().toISOString().split('T')[0];
    const data = await sql`
      SELECT COUNT(*) AS total FROM bookings
      WHERE DATE(booking_date) = ${today}
    `;
    return parseInt(data[0].total);
  } catch (error) {
    console.error('Error fetching today bookings:', error);
    throw new Error('Could not fetch today bookings');
  }
}

export async function getTotalRevenue(): Promise<number> {
  try {
    const data = await sql`
      SELECT COALESCE(SUM(total_amount), 0) AS total FROM bookings
    `;
    return parseFloat(data[0].total);
  } catch (error) {
    console.error('Error fetching revenue:', error);
    throw new Error('Could not fetch revenue');
  }
}

export async function getTotalBookings(): Promise<number> {
  try {
    const data = await sql`
      SELECT COUNT(*) AS total FROM bookings
    `;
    return parseInt(data[0].total);
  } catch (error) {
    console.error('Error fetching total bookings:', error);
    throw new Error('Could not fetch total bookings');
  }
}

export async function getBookingsPerMonth(): Promise<any[]> {
  try {
    const data = await sql`
      SELECT 
        TO_CHAR(booking_date, 'Month YYYY') AS month,
        COUNT(*) AS total
      FROM bookings
      GROUP BY TO_CHAR(booking_date, 'Month YYYY')
      ORDER BY MIN(booking_date)
    `;
    return data;
  } catch (error) {
    console.error('Error fetching bookings per month:', error);
    throw new Error('Could not fetch bookings per month');
  }
}