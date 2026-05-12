package mth.services;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import mth.models.Menus;
import mth.models.Roles;
import mth.models.Rolesmapping;
import mth.models.RolesmappingId;
import mth.repository.MenusRepository;
import mth.repository.RolesRepository;
import mth.repository.RolesmappingRepository;

@Service
public class RolesService {

    @Autowired RolesRepository RR;
    @Autowired MenusRepository MR;
    @Autowired RolesmappingRepository RM;

    // ── Roles ──────────────────────────────────────────────
    public Object getAllRoles() {
        Map<String, Object> res = new HashMap<>();
        try {
            res.put("code", 200);
            res.put("data", RR.getAllRoles());
        } catch (Exception e) {
            res.put("code", 500); res.put("message", e.getMessage());
        }
        return res;
    }

    public Object addRole(Map<String, Object> data) {
        Map<String, Object> res = new HashMap<>();
        try {
            String rolename = data.get("rolename").toString().trim();
            if (rolename.isEmpty()) { res.put("code", 400); res.put("message", "Role name cannot be empty"); return res; }
            Long newId = (RR.getMaxRoleId() == null) ? 1L : RR.getMaxRoleId() + 1;
            Roles role = new Roles();
            role.setRole(newId);
            role.setRolename(rolename);
            RR.save(role);
            res.put("code", 200);
            res.put("message", "Role added successfully");
            res.put("data", RR.getAllRoles());
        } catch (Exception e) {
            res.put("code", 500); res.put("message", e.getMessage());
        }
        return res;
    }

    // ── Menus ──────────────────────────────────────────────
    public Object getAllMenus() {
        Map<String, Object> res = new HashMap<>();
        try {
            res.put("code", 200);
            res.put("data", MR.getAllMenus());
        } catch (Exception e) {
            res.put("code", 500); res.put("message", e.getMessage());
        }
        return res;
    }

    public Object addMenu(Map<String, Object> data) {
        Map<String, Object> res = new HashMap<>();
        try {
            String menuname = data.get("menu").toString().trim();
            if (menuname.isEmpty()) { res.put("code", 400); res.put("message", "Menu name cannot be empty"); return res; }
            Long newId = (MR.getMaxMid() == null) ? 1L : MR.getMaxMid() + 1;
            Menus menu = new Menus();
            menu.setMid(newId);
            menu.setMenu(menuname);
            menu.setIcon(menuname.toLowerCase().replaceAll("\\s+", "") + ".png");
            MR.save(menu);
            res.put("code", 200);
            res.put("message", "Menu added successfully");
            res.put("data", MR.getAllMenus());
        } catch (Exception e) {
            res.put("code", 500); res.put("message", e.getMessage());
        }
        return res;
    }

    // ── Map Menu with Roles ────────────────────────────────
    public Object getMappedMids(Long roleId) {
        Map<String, Object> res = new HashMap<>();
        try {
            List<Long> mids = RM.getMappedMids(roleId);
            res.put("code", 200);
            res.put("data", mids);
        } catch (Exception e) {
            res.put("code", 500); res.put("message", e.getMessage());
        }
        return res;
    }

    public Object saveMapping(Map<String, Object> data) {
        Map<String, Object> res = new HashMap<>();
        try {
            Long roleId = Long.valueOf(data.get("role").toString());
            List<Integer> mids = (List<Integer>) data.get("mids");

            // Delete existing mappings for this role
            List<Long> existing = RM.getMappedMids(roleId);
            for (Long mid : existing) {
                RM.deleteById(new RolesmappingId(roleId, mid));
            }

            // Insert new mappings
            for (Integer mid : mids) {
                Rolesmapping rm = new Rolesmapping();
                rm.setId(new RolesmappingId(roleId, Long.valueOf(mid)));
                RM.save(rm);
            }

            res.put("code", 200);
            res.put("message", "Mapping saved successfully");
        } catch (Exception e) {
            res.put("code", 500); res.put("message", e.getMessage());
        }
        return res;
    }
}
