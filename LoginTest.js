// Import các module cần thiết
const { Builder, By, Key, until } = require('selenium-webdriver');

// Thiết lập hàm kiểm thử chính
async function runLoginTest() {
    let driver;

    try {
        // Khởi tạo trình duyệt Chrome
        console.log('1. Đang khởi tạo trình duyệt Chrome...');
        driver = await new Builder().forBrowser('chrome').build();
        await driver.manage().window().maximize();

        // 2. Truy cập trang đăng nhập demo
        const loginUrl = 'https://the-internet.herokuapp.com/login';
        console.log(`2. Đang truy cập trang đăng nhập: ${loginUrl}`);
        await driver.get(loginUrl);

        // --- Kiểm tra Đăng nhập Thành công (Sử dụng thông tin hợp lệ) ---
        console.log('\n--- BÀI KIỂM THỬ 1: Đăng nhập Thành công ---');

        // Thông tin đăng nhập hợp lệ (từ trang demo)
        const validUsername = 'tomsmith';
        const validPassword = 'SuperSecretPassword!';
        
        // Chờ các phần tử xuất hiện
        await driver.wait(until.elementLocated(By.id('username')), 10000);
        const usernameField = await driver.findElement(By.id('username'));
        const passwordField = await driver.findElement(By.id('password'));
        const loginButton = await driver.findElement(By.css('.fa-sign-in'));

        // Nhập thông tin
        console.log(`3. Nhập tên người dùng: ${validUsername}`);
        await usernameField.sendKeys(validUsername);
        console.log('4. Nhập mật khẩu hợp lệ...');
        await passwordField.sendKeys(validPassword);
        
        // Nhấn nút Đăng nhập
        console.log('5. Nhấn nút Đăng nhập...');
        await loginButton.click();

        // 6. Xác minh Đăng nhập Thành công
        // Chờ thông báo thành công (có class='success')
        const successMessage = await driver.wait(
            until.elementLocated(By.css('.flash.success')), 
            10000, 
            'Không tìm thấy thông báo thành công'
        );
        
        const messageText = await successMessage.getText();
        
        if (messageText.includes('You logged into a secure area!')) {
            console.log('✅ KIỂM THỬ 1 HOÀN TẤT: Đăng nhập thành công!');
        } else {
            console.error('❌ LỖI KIỂM THỬ 1: Đăng nhập thất bại hoặc thông báo không đúng.');
        }

        // --- Chuẩn bị cho Kiểm tra Đăng nhập Thất bại ---
        // Nhấn nút Đăng xuất (Logout) để quay lại trang đăng nhập
        await driver.findElement(By.css('.icon-signout')).click();
        console.log('   (Đã đăng xuất để chuẩn bị cho bài kiểm thử tiếp theo)');

        // --- Kiểm tra Đăng nhập Thất bại (Sử dụng mật khẩu sai) ---
        console.log('\n--- BÀI KIỂM THỬ 2: Đăng nhập Thất bại ---');

        // Thông tin đăng nhập không hợp lệ
        const invalidPassword = 'wrongpassword';
        
        // Chờ các phần tử xuất hiện trở lại và nhập thông tin
        await driver.wait(until.elementLocated(By.id('username')), 10000);
        
        const usernameField2 = await driver.findElement(By.id('username'));
        const passwordField2 = await driver.findElement(By.id('password'));
        const loginButton2 = await driver.findElement(By.css('.fa-sign-in'));

        // Nhập thông tin
        console.log(`7. Nhập tên người dùng: ${validUsername}`);
        await usernameField2.sendKeys(validUsername);
        console.log('8. Nhập mật khẩu KHÔNG hợp lệ...');
        await passwordField2.sendKeys(invalidPassword);
        
        // Nhấn nút Đăng nhập
        console.log('9. Nhấn nút Đăng nhập...');
        await loginButton2.click();

        // 10. Xác minh Đăng nhập Thất bại
        // Chờ thông báo thất bại (có class='error')
        const failureMessage = await driver.wait(
            until.elementLocated(By.css('.flash.error')), 
            10000, 
            'Không tìm thấy thông báo thất bại'
        );
        
        const failureMessageText = await failureMessage.getText();
        
        if (failureMessageText.includes('Your username is invalid!')) {
            console.log('✅ KIỂM THỬ 2 HOÀN TẤT: Đăng nhập thất bại đúng như mong đợi!');
        } else {
            console.error('❌ LỖI KIỂM THỬ 2: Đăng nhập thành công một cách bất ngờ hoặc thông báo sai.');
        }

    } catch (error) {
        console.error('Đã xảy ra lỗi nghiêm trọng trong quá trình kiểm thử:', error);
    } finally {
        // Đóng trình duyệt sau khi hoàn thành tất cả các bài test
        if (driver) {
            console.log('\n11. Đã hoàn thành các bài kiểm thử. Đang đóng trình duyệt...');
            await driver.quit();
        }
    }
}

// Chạy hàm kiểm thử
runLoginTest();
