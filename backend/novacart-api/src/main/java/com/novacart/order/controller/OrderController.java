package com.novacart.order.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.novacart.auth.controller.AuthController;
import com.novacart.auth.entity.StoreUser;
import com.novacart.auth.repository.StoreUserRepository;
import com.novacart.order.entity.StoreOrder;
import com.novacart.order.repository.OrderRepository;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.*;

@RestController @RequestMapping("/api/orders")
public class OrderController {
    private final OrderRepository orders; private final StoreUserRepository users; private final ObjectMapper mapper;
    public OrderController(OrderRepository orders,StoreUserRepository users,ObjectMapper mapper){this.orders=orders;this.users=users;this.mapper=mapper;}
    public record Item(@NotBlank String name,@Positive double price,@Min(1) int qty,String imageUrl){}
    public record OrderRequest(@NotBlank String deliveryAddress,@NotBlank String phone,@Positive double total,@NotBlank String paymentMethod,@NotEmpty List<@Valid Item> items){}
    public record StatusRequest(@NotBlank String status){}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public StoreOrder place(@Valid @RequestBody OrderRequest r,HttpSession s){
        StoreUser u=AuthController.currentUser(s,users); StoreOrder o=new StoreOrder();
        o.setOrderNumber("NOVA-"+UUID.randomUUID().toString().substring(0,8).toUpperCase()); o.setUserId(u.getId());
        o.setCustomerName(u.getName());o.setCustomerEmail(u.getEmail());o.setDeliveryAddress(r.deliveryAddress());o.setPhone(r.phone());
        o.setTotal(r.total());o.setPaymentMethod(r.paymentMethod());o.setStatus("PLACED");
        try{o.setItemsJson(mapper.writeValueAsString(r.items()));}catch(Exception e){throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid order items");}
        return orders.save(o);
    }
    @GetMapping public List<StoreOrder> mine(HttpSession s){StoreUser u=AuthController.currentUser(s,users);return orders.findByUserIdOrderByCreatedAtDesc(u.getId());}
    @GetMapping("/admin/all") public List<StoreOrder> all(HttpSession s){requireAdmin(s);return orders.findAllByOrderByCreatedAtDesc();}
    @PatchMapping("/{id}/cancel") public StoreOrder cancel(@PathVariable Long id,HttpSession s){StoreUser u=AuthController.currentUser(s,users);StoreOrder o=get(id);if(!Objects.equals(o.getUserId(),u.getId()))throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Order not found");if(!List.of("PLACED","CONFIRMED").contains(o.getStatus()))throw new ResponseStatusException(HttpStatus.CONFLICT,"This order can no longer be cancelled");o.setStatus("CANCELLED");return orders.save(o);}
    @PatchMapping("/{id}/status") public StoreOrder status(@PathVariable Long id,@Valid @RequestBody StatusRequest r,HttpSession s){requireAdmin(s);String status=r.status().toUpperCase();if(!List.of("PLACED","CONFIRMED","PACKED","SHIPPED","OUT FOR DELIVERY","DELIVERED","CANCELLED").contains(status))throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid order status");StoreOrder o=get(id);o.setStatus(status);return orders.save(o);}
    private StoreOrder get(Long id){return orders.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Order not found"));}
    private void requireAdmin(HttpSession s){if(!"ADMIN".equals(AuthController.currentUser(s,users).getRole()))throw new ResponseStatusException(HttpStatus.FORBIDDEN,"Administrator access required");}
}
