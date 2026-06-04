package com.example.demo.Service;

import com.example.demo.Book;
import com.example.demo.Repository.BookRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class BookServiceImpl implements BookService{
    @Autowired
    private BookRepo bookRepo;

    @Override
    public String upsert(Book book) {
        Book savedBook = bookRepo.save(book);
        return savedBook.toString();
    }

    @Override
    public List<Book> getall() {
        return bookRepo.findAll();
    }

    @Override
    public String delete(int id) {
        if (bookRepo.findById(id).isPresent()) {
            bookRepo.deleteById(id);
            return "deleted";
        }
        return "cant find";
    }
}
