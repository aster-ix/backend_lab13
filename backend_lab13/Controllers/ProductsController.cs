using Microsoft.AspNetCore.Mvc;

namespace backend_lab13.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {

        private static readonly List<Product> products = new List<Product>
        {
            new Product (1,"Product 1", 7600, "Category 1"),
            new Product (2,"Product 2", 12000, "Category 2"),
            new Product (3,"Product 3", 3000, "Category 3")
        };

        [HttpGet]
        public IActionResult GetAll() { 
            return Ok(products);
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var product = products.FirstOrDefault(p => p.Id == id);
            if (product == null)
            {
                return NotFound(new { message = "товар с таким айди не найден"});
            }
            return Ok(product);
        }



    }
}

public record Product(int Id, string Name, decimal Price, string Category);
