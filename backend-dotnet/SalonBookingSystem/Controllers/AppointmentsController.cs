using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SalonBookingSystem.Data;
using SalonBookingSystem.Models;

namespace SalonBookingSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AppointmentsController : ControllerBase
    {
        private readonly AppointmentContext _context;

        public AppointmentsController(AppointmentContext context)
        {
            _context = context;
        }

        // POST: api/Appointments
        [HttpPost]
        public async Task<ActionResult<Appointment>> PostAppointment(Appointment appointment)
        {
            // Basic validation
            if (string.IsNullOrEmpty(appointment.Name) || 
                string.IsNullOrEmpty(appointment.Email) || 
                string.IsNullOrEmpty(appointment.Service) || 
                string.IsNullOrEmpty(appointment.Date) || 
                string.IsNullOrEmpty(appointment.Time))
            {
                return BadRequest(new { error = "Please provide name, email, service, date, and time." });
            }

            _context.Appointments.Add(appointment);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetAppointment", new { id = appointment.Id }, new { message = "Appointment requested successfully!", appointmentId = appointment.Id });
        }

        // GET: api/Appointments
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Appointment>>> GetAppointments()
        {
            return await _context.Appointments.OrderByDescending(a => a.Date).ThenByDescending(a => a.Time).ToListAsync();
        }
    }
}