package mth.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import mth.models.Roles;

@Repository
public interface RolesRepository extends JpaRepository<Roles, Long> {

    @Query("select max(R.role) from Roles R")
    public Long getMaxRoleId();

    @Query("select R from Roles R order by R.role")
    public List<Roles> getAllRoles();
}
