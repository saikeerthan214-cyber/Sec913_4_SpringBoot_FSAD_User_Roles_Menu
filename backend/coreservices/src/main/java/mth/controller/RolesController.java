package mth.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import mth.services.RolesService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/roles")
public class RolesController {

    @Autowired RolesService RS;

    @GetMapping("/all")
    public Object getAllRoles() { return RS.getAllRoles(); }

    @PostMapping("/add")
    public Object addRole(@RequestBody Map<String, Object> data) { return RS.addRole(data); }

    @GetMapping("/menus")
    public Object getAllMenus() { return RS.getAllMenus(); }

    @PostMapping("/menus/add")
    public Object addMenu(@RequestBody Map<String, Object> data) { return RS.addMenu(data); }

    @GetMapping("/mapping/{roleId}")
    public Object getMappedMids(@PathVariable Long roleId) { return RS.getMappedMids(roleId); }

    @PostMapping("/mapping/save")
    public Object saveMapping(@RequestBody Map<String, Object> data) { return RS.saveMapping(data); }
}
