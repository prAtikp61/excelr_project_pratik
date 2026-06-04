package com.example.demo.Controllers;

import com.example.demo.Book;
import com.example.demo.Service.BookServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {
    @Autowired
    private BookServiceImpl bookService;
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deletebook(@PathVariable int id){
        String msg =bookService.delete(id);
        return ResponseEntity.ok(msg);
    }

    @GetMapping("/get")
    public ResponseEntity<List<Book>> getbook(){
        List<Book> b1= bookService.getall();
        return ResponseEntity.ok(b1);
    }

    @PostMapping("/post")
    public ResponseEntity<String> postbook(@RequestBody Book book){

        String msg =bookService.upsert(book);
        return ResponseEntity.status(201).body(msg);
    }

    @PutMapping("/put")
    public ResponseEntity<String> putbook(@RequestBody Book book){
        String msg =bookService.upsert(book);
        return ResponseEntity.ok(msg);
    }
}
