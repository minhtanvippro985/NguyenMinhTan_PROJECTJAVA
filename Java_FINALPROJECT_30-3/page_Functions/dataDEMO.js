const users = [
    {
        "id": 1,
        "firstname": "Lê",
        "lastname": "Minh Thu",
        "email": "minhthu@gmail.com",
        "password": "123456"
    },
    {
        "id": 2,
        "firstname": "Vũ",
        "lastname": "Hồng Vân",
        "email": "hongvan@yahoo.com",
        "password": "abc123"
    }
];

if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify(users));
    console.log("dữ liệu mẫu đã khởi tạo");
}