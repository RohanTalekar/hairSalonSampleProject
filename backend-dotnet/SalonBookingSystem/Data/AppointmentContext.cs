using Microsoft.EntityFrameworkCore;
using SalonBookingSystem.Models;

namespace SalonBookingSystem.Data
{
    public class AppointmentContext : DbContext
    {
        public AppointmentContext(DbContextOptions<AppointmentContext> options) : base(options)
        {
        }

        public DbSet<Appointment> Appointments { get; set; }
    }
}