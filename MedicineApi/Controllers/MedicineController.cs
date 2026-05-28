using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class MedicineController : ControllerBase
{   
    private readonly IMedicineService _service;

    public MedicineController(IMedicineService service)
    {
       _service = service;
    }

    [HttpGet]
    public IActionResult Get(string search = "")
    {
        var medicines = _service.GetAll(search);
        return Ok(medicines);
    }
}