package com.example.demo.Service;

import com.example.demo.Book;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public interface BookService {
    public String upsert(Book book);
    public List<Book> getall();
    public String delete(int book);
}
