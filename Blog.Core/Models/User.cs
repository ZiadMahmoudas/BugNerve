using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Text;

namespace Blog.Core.Models
{
    public class User : IdentityUser
    {
        public bool IsActive { get; set; } = true;
    }
}
