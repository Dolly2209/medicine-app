using System.Text.Json;

public class MedicineService : IMedicineService
{
    private readonly string _filePath = "Data/medicines.json";

    public List<Medicine> GetAll(string search)
    {
        var json = File.ReadAllText(_filePath);
        var medicines = JsonSerializer.Deserialize<List<Medicine>>(json);

        if (!string.IsNullOrEmpty(search) && search != "\"\"")
        {
            medicines = medicines
                .Where(m => m.FullName.ToLower().Contains(search.ToLower()))
                .ToList();
        }

        return medicines;
    }
}