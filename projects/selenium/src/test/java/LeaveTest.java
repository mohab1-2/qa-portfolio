import java.nio.file.Path;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.*;

public class LeaveTest {
    private WebDriver driver;
    @BeforeMethod public void setup() {
        driver = new ChromeDriver();
        driver.get(Path.of("..", "demo.html").toAbsolutePath().normalize().toUri().toString());
    }
    @DataProvider public Object[][] inputs() {
        return new Object[][] {
            { "0", "Enter a positive whole number." },
            { "1", "Request created." },
            { "2", "Request created." },
            { "3", "Request created." },
            { "4", "Insufficient leave balance." }
        };
    }
    @Test(dataProvider = "inputs") public void verifyLeaveRequest(String days, String expected) {
        driver.findElement(By.id("days")).sendKeys(days);
        driver.findElement(By.cssSelector("button[type=submit], form button")).click();
        Assert.assertEquals(driver.findElement(By.id("result")).getText(), expected);
    }
    @AfterMethod(alwaysRun = true) public void cleanup() {
        if (driver != null) driver.quit();
    }
}
