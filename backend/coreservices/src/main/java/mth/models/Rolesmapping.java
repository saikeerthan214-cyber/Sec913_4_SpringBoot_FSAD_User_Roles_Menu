package mth.models;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table
public class Rolesmapping {

    @EmbeddedId
    private RolesmappingId id;

    public RolesmappingId getId() {
        return id;
    }

    public void setId(RolesmappingId id) {
        this.id = id;
    }

    public Long getRole() {
        return id != null ? id.getRole() : null;
    }

    public Long getMid() {
        return id != null ? id.getMid() : null;
    }
}
