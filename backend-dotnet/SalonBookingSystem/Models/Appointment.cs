using System.ComponentModel.DataAnnotations;

namespace SalonBookingSystem.Models
{
    public class Appointment
    {
        public int Id { get; set; }

        [Required]
        public string? Name { get; set; }

        [Required]
        [EmailAddress]
        public string? Email { get; set; }

        public string? Phone { get; set; }

        [Required]
        public string? Service { get; set; }

        [Required]
        public string? Date { get; set; }

        [Required]
        public string? Time { get; set; }

        public string? Message { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}