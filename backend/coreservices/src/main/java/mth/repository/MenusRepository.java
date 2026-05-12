package mth.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import mth.models.Menus;

@Repository
public interface MenusRepository extends JpaRepository<Menus, Long> {

    @Query("select max(M.mid) from Menus M")
    public Long getMaxMid();

    @Query("select M from Menus M order by M.mid")
    public List<Menus> getAllMenus();
}
